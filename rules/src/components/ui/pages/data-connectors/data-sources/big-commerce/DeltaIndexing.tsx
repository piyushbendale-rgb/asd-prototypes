import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import SearchConfigurationName from '@/enums/search-configuration-name';
import CustomCircleLoader from '@/components/ui/common/custom-circle-loader/Index';
import { disableDeltaIndexingAction, enableDeltaIndexingAction } from '@/store/big-commerce-etl/action';
import { useTranslation, useAppDispatch, useAppSelector, RootState, useSearchConfigurations } from '@/store';
import { Section, TitleBox, Title, SubSection, FieldBox, SubTitle } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/styles/DeltaIndexing.style';

const DeltaIndexing = () => {

    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { searchConfigurations } = useSearchConfigurations();
    const { bigCommerceEtlDeltaCircularLoading } = useAppSelector((state: RootState) => state.bigCommerceEtlState);
    const isDeltaIndexingEnabled = ['1', 1, 'true'].includes(searchConfigurations?.[SearchConfigurationName.DELTA_INDEXING]?.value || 0);

    return (
        <Section>
            <SubSection
                shadow={true}
                checked={isDeltaIndexingEnabled}
                sx={{ margin: 0 }}
            >
                <CustomCircleLoader isLoading={bigCommerceEtlDeltaCircularLoading} />
                <SubSection>
                    <TitleBox>
                        {isDeltaIndexingEnabled && <Icons.CheckCircleOutlineOutlined color='success' />}
                        <Title>{translations.bigCommerce!.deltaIndexingTitle}</Title>
                    </TitleBox>
                    <SubTitle>
                        {translations.bigCommerce!.deltaIndexingDescription}
                    </SubTitle>
                </SubSection>

                <SubSection>
                    <FieldBox>
                        <Button
                            variant='contained'
                            onClick={() =>
                                isDeltaIndexingEnabled
                                    ? appDispatch(disableDeltaIndexingAction())
                                    : appDispatch(enableDeltaIndexingAction())
                            }
                        >
                            {isDeltaIndexingEnabled
                                ? translations.bigCommerce!.disableDeltaDataSync
                                : translations.bigCommerce!.enableDeltaDataSync
                            }
                        </Button>
                    </FieldBox>
                </SubSection>
            </SubSection>
        </Section>
    );
};

export default DeltaIndexing;
