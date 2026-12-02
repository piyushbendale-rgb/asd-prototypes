import debounce from 'lodash/debounce';
import { useFormikContext } from 'formik';
import React, { useCallback } from 'react';
import Noimage from '@/assets/images/no-image.png';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import TextField from '@/components/ui/common/elements/input/TextField';
import { useAppDispatch, useAppSelector, useTranslation } from '@/store';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { getProductListAction, setPreviewCategoriesAction, getRecommendedProductsAction } from '@/store/email-recommendation-products/action';
import { Chip, ChipWrapper } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/presets/styles/PresetsCategories.style';
import { SeedContainer, ImageMediaContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/menubar/styles/CategorySelector.style';

const CategorySelector: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const categories = getWindowItem('personalizationCategories');
    const previewCategories = useAppSelector((state) => state.emailRecommendationProductsState.previewCategories);

    const handleInputChange = (_: React.SyntheticEvent, inputValue: string) => {
        appDispatch(getProductListAction(values.recType === 'custom', {
            q: inputValue,
            filter: values.filter || {},
            boost: values.boost || {}
        }));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedOnInputChange = useCallback(debounce(handleInputChange, 300), []);

    const refreshPreview = (updatedCategories: string[]) => {
        appDispatch(setPreviewCategoriesAction(updatedCategories));
        appDispatch(getRecommendedProductsAction({ ...values }, 'preview'));
    };

    return (
        <SeedContainer>
            <Autocomplete
                multiple
                freeSolo
                autoHighlight
                options={categories?.map(c => ({
                    label: c.name,
                    id: c.categoryId,
                    imageLink: c.imageLink,
                })) ?? []}
                value={categories
                    ?.filter((c: any) => previewCategories.includes(c.categoryId))
                    .map((c: any) => ({ label: c.name, id: c.categoryId })) ?? []}
                getOptionLabel={(option: any) => option?.label || ''}
                renderTags={() => null}
                onInputChange={debouncedOnInputChange}
                isOptionEqualToValue={(option, value) => option.id === value.id}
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
                onChange={(_, value) => {
                    const categoryIds = (value as { label: string, id: string }[]).map(v => v.id).filter(Boolean);
                    refreshPreview(categoryIds);
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        fullWidth
                        size='small'
                        name='seed-category-selector'
                        variant='outlined'
                        placeholder={translations.marketingAutomation!.recsPreviewSearchBoxPlaceholderForCategory}
                    />
                )}
            />
            <ChipWrapper>
                {previewCategories.map((categoryId: string) => {
                    const category = categories?.find((c: any) => c.categoryId === categoryId);
                    return (
                        <Chip
                            key={categoryId}
                            label={category?.name ?? categoryId}
                            onDelete={() => {
                                const updated = previewCategories.filter((id: string) => id !== categoryId);
                                refreshPreview(updated);
                            }}
                            deleteIcon={<Icons.Close />}
                            size='small'
                        />
                    );
                })}
            </ChipWrapper>
        </SeedContainer>
    );
};

export default CategorySelector;
