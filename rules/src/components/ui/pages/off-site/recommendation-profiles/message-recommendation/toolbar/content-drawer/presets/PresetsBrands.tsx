import React from 'react';
import Noimage from '@/assets/images/no-image.png';
import { getWindowItem } from '@/store/windowStore';
import { ErrorMessage, useFormikContext } from 'formik';
import { useTranslation, useAppDispatch } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { getRecommendedProductsAction, setPreviewBrandsAction } from '@/store/email-recommendation-products/action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { FormControl, Chip, ChipWrapper, ImageMediaContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/presets/styles/PresetsBrands.style';

const PresetsBrands: React.FC = () => {
    const { values, errors, touched, setFieldTouched, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const personalizationBrandLookupResults = getWindowItem('personalizationBrandLookupResults') || [];
    const handleEnterKeyDown = useKeyboardShortcutHandler({ bindings: [{ key: 'Enter', preventDefault: true }] });

    const refreshPreview = (values: FormData) => {
        if (values.recType === 'custom') return;
        appDispatch(getRecommendedProductsAction({ ...values }, 'preset-brand'));
    };

    return (
        <FormControl>
            <label htmlFor='presets.brands'>{translations.marketingAutomation!.presetsBrandsLabel}</label>
            <Autocomplete
                multiple
                autoHighlight
                id='presets.brands'
                onKeyDown={handleEnterKeyDown}
                options={personalizationBrandLookupResults
                    .sort((a: any, b: any) => a.name.localeCompare(b.name))
                    .map((brand: any) => ({ label: brand.name, id: brand.name, imageLink: brand.imageLink }))}
                value={personalizationBrandLookupResults
                    .filter((brand: any) => values.presets?.brands?.includes(brand.name))
                    .map((brand: any) => ({ label: brand.name, id: brand.name }))
                }
                onChange={async (_, value: any) => {
                    const brandNames = value.map((v: any) => v.id);
                    await setFieldValue('presets.brands', brandNames);
                    setFieldTouched('presets.brands', true, false);
                    const updatedValues = { ...values, presets: { ...values.presets, brands: brandNames } as NonNullable<FormData['presets']> };
                    appDispatch(setPreviewBrandsAction(brandNames));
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
                        name="presets.brands"
                        variant="outlined"
                        error={!!((errors as any).presets?.brands && (touched as any).presets?.brands)}
                        helperText={
                            (errors as any).presets?.brands && (touched as any).presets?.brands ? (
                                <ErrorMessage name="presets.brands" />
                            ) : undefined
                        }
                        placeholder={translations.marketingAutomation!.presetsBrandsPlaceholder}
                    />
                )}
            />
            <ChipWrapper>
                {values.presets?.brands?.map((brandName: string) => (
                    <Chip
                        key={brandName}
                        label={brandName}
                        onDelete={async () => {
                            const updated = values.presets?.brands?.filter((b: string) => b !== brandName) || [];
                            await setFieldValue('presets.brands', updated);
                            setFieldTouched('presets.brands', true, false);
                            const updatedValues = { ...values, presets: { ...values.presets, brands: updated } as NonNullable<FormData['presets']> };
                            appDispatch(setPreviewBrandsAction(updated));
                            refreshPreview(updatedValues);
                        }}
                        deleteIcon={<Icons.Close />}
                        size='small'
                    />
                ))}
            </ChipWrapper>
            {(!values.presets?.brands || values.presets.brands.length === 0) &&
                <NoDataBox text={translations.marketingAutomation!.presetsBrandsNoDataLabel} />
            }
        </FormControl>
    );
};

export default PresetsBrands;
