import React from 'react';
import { getWindowItem } from '@/store/windowStore';
import { ErrorMessage, useFormikContext } from 'formik';
import { useTranslation, useAppDispatch } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { getRecommendedProductsAction, setPreviewCategoriesAction } from '@/store/email-recommendation-products/action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { FormControl, Chip, ChipWrapper } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/presets/styles/PresetsCategories.style';

const PresetsCategories: React.FC = () => {
    const { values, errors, touched, setFieldTouched, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const personalizedCategories = getWindowItem('personalizationCategories') || [];
    const handleEnterKeyDown = useKeyboardShortcutHandler({ bindings: [{ key: 'Enter', preventDefault: true }] });

    const refreshPreview = (values: FormData) => {
        appDispatch(getRecommendedProductsAction({ ...values }, 'preset-category'));
    };

    return (
        <FormControl>
            <label htmlFor='presets.categories'>{translations.marketingAutomation!.presetsCategoriesLabel}</label>
            <Autocomplete
                multiple
                autoHighlight
                id='presets.categories'
                onKeyDown={handleEnterKeyDown}
                options={personalizedCategories
                    .sort((a: any, b: any) => a.name.localeCompare(b.name))
                    .map((category: any) => ({ label: category.name, id: category.categoryId }))}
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
                renderInput={(params) => (
                    <TextField
                        {...params}
                        size="small"
                        fullWidth
                        name="presets.categories"
                        variant="outlined"
                        helperText={
                            (errors as any).presets?.categories && (touched as any).presets?.categories ? (
                                <ErrorMessage name="presets.categories" />
                            ) : undefined
                        }
                        error={!!((errors as any).presets?.categories && (touched as any).presets?.categories)}
                        placeholder={translations.marketingAutomation!.presetsCategoriesPlaceholder}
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
                <NoDataBox text={translations.marketingAutomation!.presetsCategoriesNoDataLabel} />
            }
        </FormControl>
    );
};

export default PresetsCategories;
