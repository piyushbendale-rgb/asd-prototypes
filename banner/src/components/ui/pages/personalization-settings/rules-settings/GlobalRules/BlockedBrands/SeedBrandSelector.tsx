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
import { FormData } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/BlockedBrandsForm';
import { SeedBrandSelectorContainer, SmallBrandImageMediaContainer } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/styles/SeedBrandSelector.style';

const SeedBrandSelector = () => {
    const brandRules = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState.brandRules);
    const { setFieldValue, setTouched, values } = useFormikContext<FormData>();
    const brandLookupResults = getWindowItem('personalizationBrandLookupResults');
    const { translations } = useTranslation();
    const inputRef = useRef<HTMLInputElement>(null);
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const [searchTerm, setSearchTerm] = useState<string>('');

    const options = computeBrandOptions(brandLookupResults, brandRules, 'blocked');

    return (
        <Box>
            <SeedBrandSelectorContainer>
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
                                    <Box sx={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                        <SmallBrandImageMediaContainer>
                                            <CardMedia
                                                src={brand?.imageLink || Noimage.src}
                                                alt={brand?.name}
                                            />
                                        </SmallBrandImageMediaContainer>
                                        <Typography sx={{ fontSize: '14px', wordWrap: 'break-word' }}>{field.label}</Typography>
                                    </Box>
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
                                            <Box sx={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                                <Box sx={{ width: '20px', height: '20px' }}>
                                                    <CardMedia
                                                        src={selectedProduct?.imageLink || Noimage.src}
                                                        alt={selectedProduct?.name ?? values.seed}
                                                    />
                                                    {/* <Box sx={{ fontSize: '12px', overflowWrap: 'normal' }}>a{values.seed}</Box> */}
                                                </Box>
                                            </Box>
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
            </SeedBrandSelectorContainer>
        </Box>
    );
};

export default SeedBrandSelector;
