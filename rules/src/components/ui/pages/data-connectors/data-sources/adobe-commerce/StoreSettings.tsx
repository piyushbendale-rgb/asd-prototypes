import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedStreamingMode } from '@/enums/streaming-mode';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { AdobeCommerceEtlStore } from '@/models/AdobeCommerceEtlStore';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { AdobeCommerceFormatConfig } from '@/models/AdobeCommerceFormatConfig';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { Section, TitleBox, Title, SubTitle, CollapseButton, SubSection, InputLabel, Wrapper } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/styles/StoreInfo.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: AdobeCommerceFormatConfig };

const StoreSettings: React.FC<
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
            errors.formatConfig?.store && touched.formatConfig?.store
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                <SubSection>
                    <TitleBox>
                        <Title>
                            {translations.adobeCommerce!.storeInfoLabel}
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
                        {translations.adobeCommerce!.storeInfoDescription}
                    </SubTitle>
                </SubSection>
                <Wrapper isDisabled={values.streamingMode === FeedStreamingMode.WEBHOOK}>
                    {
                        isManuallyExpanded
                        && <>

                            <SubSection>
                                <InputLabel>
                                    {translations.adobeCommerce!.store}
                                    <span> *</span>
                                </InputLabel>
                                <StandardSelect
                                    fullWidth
                                    size='small'
                                    displayEmpty
                                    name='store'
                                    variant='outlined'
                                    value={values.formatConfig.store}
                                    placeholder={translations.adobeCommerce!.storePlaceholder}
                                    onChange={(event: any) => setFieldValue('formatConfig.store', event.target.value)}
                                    error={touched.formatConfig?.store && Boolean(errors.formatConfig?.store)}
                                    helperText={<ErrorMessage name='formatConfig.store' />}
                                >
                                    {stores?.map((store: AdobeCommerceEtlStore, index: number) => (
                                        <MenuItem key={index} value={store.code}>
                                            {store.name}
                                        </MenuItem>
                                    ))}
                                </StandardSelect>
                            </SubSection>
                        </>
                    }
                </Wrapper>
            </Section>
        );
    };

export default StoreSettings;
