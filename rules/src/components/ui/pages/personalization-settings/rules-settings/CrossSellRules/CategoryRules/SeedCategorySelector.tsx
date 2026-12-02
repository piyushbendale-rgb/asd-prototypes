import { useFormikContext } from 'formik';
import React, { useRef, useState } from 'react';
import Noimage from '@/assets/images/no-image.png';
import { getWindowItem } from '@/store/windowStore';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { computeCategoryOptions } from '@/store/personalization-settings-category-rules/action';
import { FormData } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/CategoryRulesForm';
import { MediaContainer, SeedCategorySelectorContainer } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/styles/SeedCategorySelector.style';

const SeedCategorySelector = () => {
    const inputRef = useRef<HTMLInputElement>(null);
    const categories = getWindowItem('personalizationCategories');
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const { setFieldValue, setTouched, values } = useFormikContext<FormData>();
    const { categoryRules } = useAppSelector((state: RootState) => state.personalizationSettingsCategoryRulesState);
    const { translations } = useTranslation();
    const [searchTerm, setSearchTerm] = useState<string>('');

    const options = computeCategoryOptions(categories, categoryRules);

    return (
        <Box>
            <SeedCategorySelectorContainer>
                <Typography sx={{ fontSize: '14px' }}>
                    {translations.personalizationSettings!.crossSellRulesCategoryDialogWhenLookingAtLabel}
                </Typography>
                <Box>
                    <Autocomplete
                        noOptionsText={translations.personalizationSettings!.noProductsFoundLabel}
                        options={options}
                        defaultValue={options.find(f => f.id === values.seed)}
                        isOptionEqualToValue={(option, val) => option.id === val.id}
                        renderOption={(renderProps, field) => {
                            const category = categories?.find(f => f.categoryId === field.id);
                            const props = renderProps as React.HTMLAttributes<HTMLDivElement>;
                            return (
                                <Box {...props} key={field.id}>
                                    <MediaContainer>
                                        <Box>
                                            <CardMedia
                                                src={category?.imageLink || Noimage.src}
                                                alt={category?.name}
                                            />
                                        </Box>
                                        <Typography><EllipsisTooltip>{field.label}</EllipsisTooltip></Typography>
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
                            const selectedCategory = categories?.find(f => f.categoryId === values.seed);
                            const showAdornment = !isFocused && !searchTerm && values.seed && selectedCategory;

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
                                            ? <MediaContainer>
                                                <Box>
                                                    <CardMedia
                                                        src={selectedCategory?.imageLink || Noimage.src}
                                                        alt={selectedCategory?.name ?? values.seed}
                                                    />
                                                </Box>
                                            </MediaContainer>
                                            : null
                                    }}
                                    fullWidth
                                    size='small'
                                    value={searchTerm}
                                    name='seed-category-selector'
                                    variant='outlined'
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder={isFocused || !values.seed ? translations.personalizationSettings!.formSeedCategorySearchBoxPlaceholder : ''}
                                />
                            );
                        }}
                    />
                </Box>
                <Typography sx={{ fontSize: '14px' }}>
                    {translations.personalizationSettings!.crossSellRulesProductRulesDialogCategoryLabel}
                    {values.seed && (
                        <Typography component="span" sx={{ fontSize: '12px', ml: 0.5 }}>
                            ({translations.personalizationSettings!.crossSellRulesProductRulesDialogCategoryIdLabel} {values.seed})
                        </Typography>
                    )}
                </Typography>
            </SeedCategorySelectorContainer>
        </Box>
    );
};

export default SeedCategorySelector;
