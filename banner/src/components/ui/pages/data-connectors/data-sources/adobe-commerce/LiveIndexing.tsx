import { Feed } from '@/models/Feeds';
import { FormikHelpers, FormikValues } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedStreamingMode } from '@/enums/streaming-mode';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { AdobeCommerceFormatConfig } from '@/models/AdobeCommerceFormatConfig';
import CustomCircleLoader from '@/components/ui/common/custom-circle-loader/Index';
import { useTranslation, useAppDispatch, useAppSelector, RootState } from '@/store';
import { enableLiveIndexingAction, disableLiveIndexingAction } from '@/store/adobe-commerce-etl/action';
import { Section, TitleBox, Title, SubSection, FieldBox, SubTitle } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/styles/LiveIndexing.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: AdobeCommerceFormatConfig };

const LiveIndexing: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        values: FormikValues
    }
> = (
    {
        values
    }
) => {

        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { adobeCommerceEtlCircularLoading } = useAppSelector((state: RootState) => state.adobeCommerceEtlState);

        return (
            <Section>
                <SubSection
                    shadow={true}
                    checked={values.streamingMode !== FeedStreamingMode.NONE}
                    sx={{ margin: 0 }}
                >
                    <CustomCircleLoader isLoading={adobeCommerceEtlCircularLoading} />
                    <SubSection>
                        <TitleBox>
                            {values.streamingMode !== FeedStreamingMode.NONE && <Icons.CheckCircleOutlineOutlined color='success' />}
                            <Title>{translations.adobeCommerce!.liveIndexingTitle}</Title>
                        </TitleBox>
                        <SubTitle>
                            {translations.adobeCommerce!.liveIndexingDescription}
                        </SubTitle>
                    </SubSection>

                    <SubSection>
                        <FieldBox>
                            <Button
                                variant='contained'
                                onClick={() =>
                                    values.streamingMode !== FeedStreamingMode.NONE
                                        ? appDispatch(disableLiveIndexingAction())
                                        : appDispatch(enableLiveIndexingAction())
                                }
                            >
                                {values.streamingMode !== FeedStreamingMode.NONE
                                    ? translations.adobeCommerce!.disableLiveDataSync
                                    : translations.adobeCommerce!.enableLiveDataSync
                                }
                            </Button>
                        </FieldBox>
                    </SubSection>
                </SubSection>
            </Section>
        );
    };

export default LiveIndexing;
