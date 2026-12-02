import debounce from 'lodash/debounce';
import { useFormikContext } from 'formik';
import { FormHelperText } from '@mui/material';
import Noimage from '@/assets/images/no-image.png';
import { getWindowItem } from '@/store/windowStore';
import React, { useEffect, useRef, useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import TextField from '@/components/ui/common/elements/input/TextField';
import { useAppDispatch, useAppSelector, useTranslation } from '@/store';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { getProductListAction } from '@/store/personalization-settings-product-list/action';
import { computeCrossSellSeedProductOptions } from '@/store/personalization-settings-cross-sell-product-rules/action';
import { addToProductLookupResultsAction, getPersonalizationSettingsProductDetailsAction } from '@/store/boost-admin/action';
import { FormData } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/ProductRulesForm';
import { Container, MediaContainer } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/styles/SeedProductSelector.style';

const EMPTY_PRODUCT_LOOKUP_RESULTS = {};

const SeedProductSelector = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const debouncedOnInputChangeRef = useRef<ReturnType<typeof debounce> | undefined>(undefined);
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const { setFieldValue, setTouched, values } = useFormikContext<FormData>();
    const { translations } = useTranslation();
    const [searchTerm, setSearchTerm] = useState<string>('');
    const appDispatch = useAppDispatch();
    const { isSearchingProductsLoading } = useAppSelector(state => state.personalizationSettingsProductListState);
    const { crossSellProductRules } = useAppSelector(state => state.personalizationSettingsCrossSellProductRulesState);
    const productLookupResults = useSyncExternalWindowStore('personalizationProductLookupResults') ?? EMPTY_PRODUCT_LOOKUP_RESULTS;
    const productSearch = getWindowItem('personalizationProductSearch');
    const searchProducts = productSearch?.searched ?? null;
    const defaultSearchProducts = productSearch?.default ?? null;

    if (!debouncedOnInputChangeRef.current) {
        debouncedOnInputChangeRef.current = debounce(
            (_: React.SyntheticEvent, inputValue: string) => appDispatch(getProductListAction(inputValue)),
            300
        );
    }
    const debouncedOnInputChange = debouncedOnInputChangeRef.current;

    useEffect(() => () => debouncedOnInputChange.cancel(), [debouncedOnInputChange]);

    return (
        <Box sx={{ p: '0px 32px' }}>
            <Container>
                <Typography>
                    {translations.personalizationSettings!.crossSellRulesProductRulesDialogWhenLookingAtLabel}
                </Typography>
                <Box>
                    <Autocomplete
                        noOptionsText={translations.personalizationSettings!.noProductsFoundLabel}
                        isLoading={isSearchingProductsLoading}
                        getOptionLabel={() => searchTerm}
                        filterOptions={(options) => options}
                        isOptionEqualToValue={(option) => {
                            const selectedID = productLookupResults[values.seed]?.id ?? values.seed;
                            return option.id === selectedID;
                        }}
                        value={values.seed ? {
                            id: values.seed,
                            label: productLookupResults[values.seed]?.name ?? values.seed
                        } : null}
                        options={searchTerm
                            ? computeCrossSellSeedProductOptions(searchProducts, productLookupResults, null)
                            : computeCrossSellSeedProductOptions(defaultSearchProducts, productLookupResults, crossSellProductRules)}
                        renderOption={(renderProps, field) => {
                            const props = renderProps as React.HTMLAttributes<HTMLDivElement>;
                            return (
                                <Box {...props} key={field.id}>
                                    <MediaContainer>
                                        <Box>
                                            <CardMedia
                                                src={(field as typeof field & { imageUrl?: string }).imageUrl || Noimage.src}
                                                alt={field.label}
                                            />
                                        </Box>
                                        <Box>
                                            <Typography>{field.label}</Typography>
                                            <Typography>{translations.personalizationSettings!.crossSellRulesProductRulesDialogProductIdLabel} {field.id}</Typography>
                                        </Box>
                                    </MediaContainer>
                                </Box>
                            );
                        }
                        }
                        onChange={async (_, value) => {
                            const selectedId = (value as { id: string; label: string })?.id;
                            const activeProducts = searchTerm ? searchProducts : defaultSearchProducts;
                            const matchedProduct = selectedId ? activeProducts?.resultsById[selectedId] : undefined;

                            // If product is not present in the current results
                            if (!matchedProduct) {
                                // Fallback to ID an don't call any additional APIS
                                if (selectedId) {
                                    await setFieldValue('seed', selectedId);
                                    setTouched({ seed: true });
                                    setSearchTerm('');
                                    setTimeout(() => {
                                        if (inputRef.current) {
                                            inputRef.current.blur();
                                        }
                                    }, 0);
                                    return;
                                }

                                await setFieldValue('seed', '');
                                return;
                            }
                            await setFieldValue('seed', matchedProduct.sku ?? matchedProduct.uid);
                            setTouched({ seed: true });
                            setSearchTerm('');
                            appDispatch(addToProductLookupResultsAction({
                                id: matchedProduct.uid,
                                sku: matchedProduct.sku,
                                name: matchedProduct.name,
                                imageLink: matchedProduct.imageUrl,
                                isInactive: false,
                                isExcluded: false
                            }));
                            appDispatch(getPersonalizationSettingsProductDetailsAction([matchedProduct.sku]));
                            setTimeout(() => {
                                if (inputRef.current) {
                                    inputRef.current.blur();
                                }
                            }, 0);
                        }}
                        sx={{ width: '300px' }}
                        onInputChange={(event, newValue, reason) => {
                            if (reason !== 'input') return;
                            debouncedOnInputChange(event, newValue);
                        }}
                        renderInput={(params) => {
                            const showAdornment = !isFocused && !searchTerm && values.seed;

                            return (
                                <TextField
                                    {...params}
                                    onFocus={() => {
                                        setIsFocused(true);
                                        setSearchTerm('');
                                    }}
                                    onBlur={() => {
                                        setIsFocused(false);
                                        setSearchTerm('');
                                    }}
                                    inputRef={inputRef}
                                    InputProps={{
                                        ...params.InputProps,
                                        startAdornment: showAdornment
                                            ?
                                            <MediaContainer>
                                                <Box>
                                                    <CardMedia
                                                        src={productLookupResults[values.seed]?.imageLink || Noimage.src}
                                                        alt={productLookupResults[values.seed]?.name ?? values.seed}
                                                    />
                                                </Box>
                                                <Typography> <EllipsisTooltip>{productLookupResults[values.seed]?.name ?? values.seed}</EllipsisTooltip></Typography>
                                            </MediaContainer>
                                            : null
                                    }}
                                    fullWidth
                                    size='small'
                                    value={''}
                                    name='seed-product-selector'
                                    variant='outlined'
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder={isFocused || !values.seed ? translations.personalizationSettings!.formSeedProductSearchBoxPlaceholder : ''}
                                />
                            );
                        }}
                    />
                </Box>
                <Typography>
                    {translations.personalizationSettings!.crossSellRulesProductRulesDialogProductLabel}
                    {values.seed && (
                        <Typography component="span" sx={{ fontSize: '12px', ml: 0.5 }}>
                            ({translations.personalizationSettings!.crossSellRulesProductRulesDialogProductIdLabel} {productLookupResults[values.seed]?.id ?? values.seed})
                        </Typography>
                    )}
                </Typography>
            </Container>
            {values.seed && productLookupResults[values.seed]?.isExcluded
                && <FormHelperText>
                    {productLookupResults[values.seed]?.isInactive
                        ? translations.personalizationSettings!.productInactive
                        : translations.personalizationSettings!.productExcluded}
                </FormHelperText>
            }
        </Box>
    );
};

export default SeedProductSelector;
