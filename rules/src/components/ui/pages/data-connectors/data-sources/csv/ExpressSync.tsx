import { FormikValues } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import { FeedStreamingMode } from '@/enums/streaming-mode';
import Button from '@/components/ui/common/elements/input/Button/Index';
import CustomCircleLoader from '@/components/ui/common/custom-circle-loader/Index';
import { useTranslation, useAppDispatch, useAppSelector, RootState } from '@/store';
import { disableExpressSyncAction, enableExpressSyncAction } from '@/store/csv-etl/action';
import { Section, TitleBox, Title, SubSection, FieldBox, SubTitle } from '@/components/ui/pages/data-connectors/data-sources/csv/styles/ExpressSync.style';

const ExpressSync: React.FC<
    {
        values: FormikValues
    }
> = (
    {
        values
    }
) => {

        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { csvEtlCircularLoading } = useAppSelector((state: RootState) => state.csvEtlState);

        return (
            <Section>
                <SubSection
                    shadow={true}
                    checked={values.streamingMode !== FeedStreamingMode.NONE}
                    sx={{ margin: 0 }}
                >
                    <CustomCircleLoader isLoading={csvEtlCircularLoading} />
                    <SubSection>
                        <TitleBox>
                            {values.streamingMode !== FeedStreamingMode.NONE && <Icons.CheckCircleOutlineOutlined color='success' />}
                            <Title>{translations.csv!.expressSyncTitle}</Title>
                        </TitleBox>
                        <SubTitle>
                            {translations.csv!.expressSyncDescription}
                        </SubTitle>
                    </SubSection>

                    <SubSection>
                        <FieldBox>
                            <Button
                                variant='contained'
                                onClick={() =>
                                    values.streamingMode !== FeedStreamingMode.NONE
                                        ? appDispatch(disableExpressSyncAction())
                                        : appDispatch(enableExpressSyncAction())
                                }
                            >
                                {values.streamingMode !== FeedStreamingMode.NONE
                                    ? translations.csv!.disableExpressSync
                                    : translations.csv!.enableExpressSync
                                }
                            </Button>
                        </FieldBox>
                    </SubSection>
                </SubSection>
            </Section>
        );
    };

export default ExpressSync;
