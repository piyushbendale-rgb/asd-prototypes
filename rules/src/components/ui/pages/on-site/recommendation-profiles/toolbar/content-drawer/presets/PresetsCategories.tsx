import React from 'react';
import { useFormikContext } from 'formik';
import Noimage from '@/assets/images/no-image.png';
import { getWindowItem } from '@/store/windowStore';
import { useTranslation, useAppDispatch } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { getRecommendedProductsAction, setPreviewCategoriesAction } from '@/store/site-recommendation-products/action';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { FormControl, Chip, ChipWrapper, ImageMediaContainer } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/presets/styles/PresetsCategories.style';

const PresetsCategories: React.FC = () => {
    const { values, errors, touched, setFieldTouched, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const personalizedCategories = getWindowItem('personalizationCategories') || [];
    const handleEnterKeyDown = useKeyboardShortcutHandler({ bindings: [{ key: 'Enter', preventDefault: true }] });

    const refreshPreview = (values: FormData) => {
        if (values.customType === 'dynamic') return;
        appDispatch(getRecommendedProductsAction({ ...values }, 'preset-category'));
    };

    return (
        <FormControl>
            <label htmlFor='presets.categories'>{translations.recommendationProfiles!.presetsCategoriesLabel}</label>
            <Autocomplete
                multiple
                autoHighlight
                id='presets.categories'
                onKeyDown={handleEnterKeyDown}
                options={personalizedCategories
                    .sort((a: any, b: any) => a.name.localeCompare(b.name))
                    .map((category: any) => ({ label: category.name, id: category.categoryId, imageLink: category.imageLink }))}
                value={personalizedCategories
                    .filter((category: any) => values.presets?.categories?.includes(category.categoryId))
                    .map((category: any) => ({ label: category.name, id: category.categoryId }))
                }
                onChange={async (_, value: any) => {
                    const categoryIds = value.map((v: any) => v.id);
                    await setFieldValue('presets.categories', categoryIds);
                    setFieldTouched('presets.categories', true, false);
                    const updatedValues = { ...values, presets: { ...values.presets, categories: categoryIds } as NonNullable<FormData['presets']> };
                    appDispatch(setPreviewCategoriesAction(categoryIds));
                    refreshPreview(updatedValues);
                }}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                renderTags={() => null}
                renderOption={(renderProps, field) => {
                    const { imageLink } = field as { label: string; id: string; imageLink?: string };
                    const props = renderProps as React.HTMLAttributes<HTMLDivElement>;
                    return (
                        <Box {...props} key={field.id}>
                            <ImageMediaContainer>
                                <Box>
                                    <CardMedia
                                        src={imageLink || Noimage.src}
                                        alt={field.label}
                                    />
                                </Box>
                                <Typography>{field.label}</Typography>
                            </ImageMediaContainer>
                        </Box>
                    );
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        size="small"
                        fullWidth
                        name="presets.categories"
                        variant="outlined"
                        error={!!((errors as any).presets?.categories && (touched as any).presets?.categories)}
                        placeholder={translations.recommendationProfiles!.presetsCategoriesPlaceholder}
                    />
                )}
            />
            <ChipWrapper>
                {values.presets?.categories?.map((categoryId: string) => {
                    const category = personalizedCategories.find((c: any) => c.categoryId === categoryId);
                    return (
                        <Chip
                            key={categoryId}
                            label={category?.name ?? categoryId}
                            onDelete={async () => {
                                const updated = values.presets?.categories?.filter((id: string) => id !== categoryId) || [];
                                await setFieldValue('presets.categories', updated);
                                setFieldTouched('presets.categories', true, false);
                                const updatedValues = { ...values, presets: { ...values.presets, categories: updated } as NonNullable<FormData['presets']> };
                                appDispatch(setPreviewCategoriesAction(updated));
                                refreshPreview(updatedValues);
                            }}
                            deleteIcon={<Icons.Close />}
                            size='small'
                        />
                    );
                })}
            </ChipWrapper>
            {(!values.presets?.categories || values.presets.categories.length === 0) &&
                <NoDataBox text={translations.recommendationProfiles!.presetsCategoriesNoDataLabel} />
            }
        </FormControl>
    );
};

export default PresetsCategories;
