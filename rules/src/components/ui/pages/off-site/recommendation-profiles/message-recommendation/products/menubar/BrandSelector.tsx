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
import { getProductListAction, setPreviewBrandsAction, getRecommendedProductsAction } from '@/store/email-recommendation-products/action';
import { SeedContainer, ImageMediaContainer, Chip, ChipWrapper } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/menubar/styles/BrandSelector.style';

const BrandSelector: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const brandLookupResults = getWindowItem('personalizationBrandLookupResults');
    const previewBrands = useAppSelector((state) => state.emailRecommendationProductsState.previewBrands);

    const handleInputChange = (_: React.SyntheticEvent, inputValue: string) => {
        appDispatch(getProductListAction(values.recType === 'custom', {
            q: inputValue,
            filter: values.filter || {},
            boost: values.boost || {}
        }));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedOnInputChange = useCallback(debounce(handleInputChange, 300), []);

    const refreshPreview = (updatedBrands: string[]) => {
        appDispatch(setPreviewBrandsAction(updatedBrands));
        appDispatch(getRecommendedProductsAction({ ...values }, 'preview'));
    };

    return (
        <SeedContainer>
            <Autocomplete
                multiple
                freeSolo
                autoHighlight
                options={brandLookupResults?.map(brand => ({
                    label: brand.name,
                    id: brand.name,
                    imageLink: brand.imageLink,
                })) ?? []}
                value={brandLookupResults
                    ?.filter((brand: any) => previewBrands.includes(brand.name))
                    .map((brand: any) => ({ label: brand.name, id: brand.name })) ?? []}
                disableVirtualization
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
                    const brandNames = (value as { label: string, id: string }[]).map(v => v.id).filter(Boolean);
                    refreshPreview(brandNames);
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        fullWidth
                        size='small'
                        name='seed-brand-selector'
                        variant='outlined'
                        placeholder={translations.marketingAutomation!.recsPreviewSearchBoxPlaceholderForBrand}
                    />
                )}
            />
            <ChipWrapper>
                {previewBrands.map((brandName: string) => (
                    <Chip
                        key={brandName}
                        label={brandName}
                        onDelete={() => {
                            const updated = previewBrands.filter((b: string) => b !== brandName);
                            refreshPreview(updated);
                        }}
                        deleteIcon={<Icons.Close />}
                        size='small'
                    />
                ))}
            </ChipWrapper>
        </SeedContainer>
    );
};

export default BrandSelector;
