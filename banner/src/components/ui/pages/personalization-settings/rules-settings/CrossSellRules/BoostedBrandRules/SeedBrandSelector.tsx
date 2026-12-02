import { useFormikContext } from 'formik';
import React, { useRef, useState } from 'react';
import Noimage from '@/assets/images/no-image.png';
import { getWindowItem } from '@/store/windowStore';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { computeBrandOptions } from '@/store/personalization-settings-brand-rules/action';
import { FormData } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/BoostedBrandRulesForm';
import { Container, MediaContainer } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/styles/SeedBrandSelector.style';

const SeedBrandSelector = () => {
    const brandRules = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState.brandRules);
    const inputRef = useRef<HTMLInputElement>(null);
    const brandLookupResults = getWindowItem('personalizationBrandLookupResults');
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const { setFieldValue, setTouched, values } = useFormikContext<FormData>();
    const { translations } = useTranslation();
    const [searchTerm, setSearchTerm] = useState<string>('');

    const options = computeBrandOptions(brandLookupResults, brandRules, 'boosted');

    return (
        <Box>
            <Container>
                <Typography sx={{ fontSize: '14px' }}>
                    {translations.personalizationSettings!.brandSelectorDialogWhenLookingAtLabel}
                </Typography>
                <Box>
                    <Autocomplete
                        noOptionsText={translations.personalizationSettings!.noProductsFoundLabel}
                        options={options}
                        defaultValue={options.find(f => f.id === values.seed)}
                        isOptionEqualToValue={(option, val) => option.id === val.id}
                        renderOption={(renderProps, field) => {
                            const brand = brandLookupResults?.find(f => f.name === field.id);
                            const props = renderProps as React.HTMLAttributes<HTMLDivElement>;
                            return (
                                <Box {...props} key={field.id}>
                                    <MediaContainer>
                                        <Box>
                                            <CardMedia
                                                src={brand?.imageLink || Noimage.src}
                                                alt={brand?.name}
                                            />
                                        </Box>
                                        <Typography>{field.label}</Typography>
                                    </MediaContainer>
                                </Box>
                            );
                        }
                        }
                        onChange={async (_, value) => {
                            await setFieldValue('seed', (value as { label: string, id: string })?.id ?? null);
                            setTouched({ seed: true });
                            setSearchTerm('');
                            if (value) {
                                setTimeout(() => {
                                    if (inputRef.current) {
                                        inputRef.current.blur();
                                    }
                                }, 0);
                            }
                        }}
                        sx={{ width: '300px' }}
                        renderInput={(params) => {
                            const selectedProduct = brandLookupResults?.find(f => f.name === values.seed);
                            const showAdornment = !isFocused && !searchTerm && values.seed && selectedProduct;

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
                                                        src={selectedProduct?.imageLink || Noimage.src}
                                                        alt={selectedProduct?.name ?? values.seed}
                                                    />
                                                    {/* <Box>{values.seed}</Box> */}
                                                </Box>
                                            </MediaContainer>
                                            : null
                                    }}
                                    fullWidth
                                    size='small'
                                    value={searchTerm}
                                    name='seed-product-selector'
                                    variant='outlined'
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder={isFocused || !values.seed ? translations.personalizationSettings!.formSeedBrandSearchBoxPlaceholder : ''}
                                />
                            );
                        }}
                    />
                </Box>
                <Typography sx={{ fontSize: '14px' }}>
                    {translations.personalizationSettings!.crossSellRulesProductRulesDialogBrandLabel}
                    {values.seed && (
                        <Typography component="span" sx={{ fontSize: '12px', ml: 0.5 }}>
                            ({translations.personalizationSettings!.crossSellRulesProductRulesDialogBrandIdLabel} {values.seed})
                        </Typography>
                    )}
                </Typography>
            </Container>
        </Box>
    );
};

export default SeedBrandSelector;
