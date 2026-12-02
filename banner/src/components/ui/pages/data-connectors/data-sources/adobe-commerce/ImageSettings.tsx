import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedStreamingMode } from '@/enums/streaming-mode';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { AdobeCommerceFormatConfig } from '@/models/AdobeCommerceFormatConfig';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { Section, TitleBox, Title, SubTitle, CollapseButton, SubSection, FieldBox, FieldBoxLabel, InputLabel, Wrapper } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/styles/ImageSettings.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: AdobeCommerceFormatConfig };

const ImageSettings: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        values: FormikValues,
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
    }
> = (
    {
        setFieldValue,
        values,
        errors,
        touched
    }
) => {

        const { translations } = useTranslation();
        const { stores } = useAppSelector((state: RootState) => state.adobeCommerceEtlState);
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);

        const hasSectionErrors = Boolean(
            (errors.formatConfig?.thumbWidth && touched.formatConfig?.thumbWidth)
            || (errors.formatConfig?.thumbHeight && touched.formatConfig?.thumbHeight)
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        const imageTypeOptions = stores.flatMap(store =>
            Object.entries(store.images).map(([code, props]) => ({
                code,
                ...props,
            }))
        ) || [];

        return (
            <Section isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                <SubSection>
                    <TitleBox>
                        <Title>
                            {translations.adobeCommerce!.imageSettingsLabel}
                            {
                                values.streamingMode === FeedStreamingMode.WEBHOOK
                                && <Tooltip
                                    title={translations.adobeCommerce!.disableFeatureTooltip}
                                    placement='top'
                                >
                                    <span><Icons.InfoOutlined /></span>
                                </Tooltip>
                            }
                        </Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.adobeCommerce!.imageSettingsDescription}
                    </SubTitle>
                </SubSection>
                <Wrapper isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                    {
                        isManuallyExpanded
                        && <>
                            <SubSection>
                                <InputLabel>
                                    {translations.adobeCommerce!.imageTypes}
                                </InputLabel>
                                <Autocomplete
                                    multiple
                                    size='small'
                                    id='imageTypes'
                                    disableListWrap
                                    disableCloseOnSelect
                                    forcePopupIcon={false}
                                    options={imageTypeOptions?.map(b => ({
                                        id: b.code,
                                        label: b.code
                                    }))}
                                    isOptionEqualToValue={(option, value) => option.id === value.id}
                                    value={values.formatConfig?.imageTypes?.map((b: string) => ({ id: b, label: b })) ?? []}
                                    onChange={(_event, newValue) => {
                                        const fieldValue = newValue as { label: string; id: string | number }[];
                                        setFieldValue('formatConfig.imageTypes', fieldValue.map(f => f.id));
                                    }}
                                    renderOption={(props, option, { selected }) => {
                                        const { key, ...optionProps } = props;
                                        return (
                                            <li key={key} {...optionProps}>
                                                <Checkbox checked={selected} />
                                                {option.label}
                                            </li>
                                        );
                                    }}
                                    sx={{
                                        minWidth: 300,
                                        '&& .MuiInputBase-root': {
                                            height: 'auto',
                                            minHeight: '38px',
                                        }
                                    }}
                                    renderInput={(params) => (
                                        <TextField {...params}
                                            variant="outlined"
                                            placeholder={translations.adobeCommerce!.imageTypesSelectLabel}
                                        />
                                    )}
                                />
                            </SubSection>

                            <SubSection
                                shadow={true}
                                checked={values.formatConfig.keepAspectRatio}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.keepAspectRatio'
                                        name='formatConfig.keepAspectRatio'
                                        checked={values.formatConfig.keepAspectRatio}
                                        onChange={(e) => setFieldValue('formatConfig.keepAspectRatio', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.adobeCommerce!.keepAspectRatio}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>

                            <SubSection>
                                <InputLabel>
                                    {translations.adobeCommerce!.thumbWidth}
                                    <span> *</span>
                                </InputLabel>
                                <TextField
                                    fullWidth
                                    size='small'
                                    id='formatConfig.thumbWidth'
                                    name='formatConfig.thumbWidth'
                                    variant='outlined'
                                    value={values.formatConfig.thumbWidth}
                                    placeholder={translations.adobeCommerce!.thumbWidthPlaceholder}
                                    onChange={(event) => setFieldValue('formatConfig.thumbWidth', event.target.value)}
                                    error={touched.formatConfig?.thumbWidth && Boolean(errors.formatConfig?.thumbWidth)}
                                    helperText={<ErrorMessage name='formatConfig.thumbWidth' />}
                                />
                            </SubSection>

                            <SubSection>
                                <InputLabel>
                                    {translations.adobeCommerce!.thumbHeight}
                                    <span> *</span>
                                </InputLabel>
                                <TextField
                                    fullWidth
                                    size='small'
                                    id='formatConfig.thumbHeight'
                                    name='formatConfig.thumbHeight'
                                    variant='outlined'
                                    value={values.formatConfig.thumbHeight}
                                    placeholder={translations.adobeCommerce!.thumbHeightPlaceholder}
                                    onChange={(event) => setFieldValue('formatConfig.thumbHeight', event.target.value)}
                                    error={touched.formatConfig?.thumbHeight && Boolean(errors.formatConfig?.thumbHeight)}
                                    helperText={<ErrorMessage name='formatConfig.thumbHeight' />}
                                />
                            </SubSection>

                            <SubSection
                                shadow={true}
                                checked={values.formatConfig.includeMediaGallery}
                            >
                                <FieldBox>
                                    <Checkbox
                                        id='formatConfig.includeMediaGallery'
                                        name='formatConfig.includeMediaGallery'
                                        checked={values.formatConfig.includeMediaGallery}
                                        onChange={(e) => setFieldValue('formatConfig.includeMediaGallery', e.target.checked)}
                                    />
                                    <FieldBoxLabel>{translations.adobeCommerce!.includeMediaGallery}</FieldBoxLabel>
                                </FieldBox>
                            </SubSection>
                        </>
                    }
                </Wrapper>
            </Section>
        );
    };

export default ImageSettings;
