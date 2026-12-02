import React, { useReducer } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import WarningNote from '@/components/ui/common/warning-note/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { useTranslation, useAppSelector, RootState, useSearchConfigurations } from '@/store';
import HybridSearchConfirmationDialog from '@/components/ui/pages/search-optimizations/hybrid-search/HybridSearchConfirmationDialog';
import { DisableButton, Container, Content, InfoSection } from '@/components/ui/pages/search-optimizations/hybrid-search/styles/EnableDisabledHybridSearch.style';

type ConfirmationDialogState = {
    isDialogOpen: boolean;
    type: boolean | null;
};

type Action =
    | { type: 'OPEN_DIALOG'; payload: boolean }
    | { type: 'CLOSE_DIALOG' }
    | { type: 'RESET' };

const initialState: ConfirmationDialogState = {
    isDialogOpen: false,
    type: null,
};

function reducer(state: ConfirmationDialogState, action: Action): ConfirmationDialogState {
    switch (action.type) {
        case 'OPEN_DIALOG':
            return { ...state, isDialogOpen: true, type: action.payload };
        case 'CLOSE_DIALOG':
            return { ...state, isDialogOpen: false };
        case 'RESET':
        default:
            return initialState;
    }
}

const EnableDisabledHybridSearch: React.FC<
    {
        isEnabled: boolean,
    }
> = (
    {
        isEnabled
    }
) => {
        const { translations } = useTranslation();
        const { searchConfigurations } = useSearchConfigurations();
        const { HVMFieldConfigurations } = useAppSelector((state: RootState) => state.HVMFieldConfigurationsState);
        const hybridSearchSimilarityScoreThreshold = searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_SIMILARITY_SCORE_THRESHOLD];
        const hybridSearchTopResults = searchConfigurations?.[SearchConfigurationName.HYBRID_SEARCH_TOP_RESULTS];
        const [state, dispatch] = useReducer(reducer, initialState);
        const closeDialog = () => dispatch({ type: 'CLOSE_DIALOG' });

        //Warning Message
        const warningMessages: string[] = [];
        if (!hybridSearchSimilarityScoreThreshold?.value || !hybridSearchTopResults?.value) {
            warningMessages.push(translations.hybridSearch!.hybridSearchFieldInvalidMessage);
        }
        if (!HVMFieldConfigurations.some((field) => field.enabled)) {
            warningMessages.push(translations.hybridSearch!.hybridSearchConfigurationInvalidMessage);
        }

        return <>
            <MarketingPage
                headerTitle={translations.hybridSearch!.marketingPageHeaderTitle}
                headerIcon='SparkleSecondaryMain'
            >
                <Container>
                    <Content>
                        <Box>
                            <Typography>{translations.hybridSearch!.publishedMarketingPageSubTitle}</Typography>
                        </Box>
                        {isEnabled
                            ? <DisableButton>
                                <Button
                                    variant='outlined'
                                    data-automationtestid='disable-button'
                                    onClick={() => dispatch({ type: 'OPEN_DIALOG', payload: isEnabled })}
                                >
                                    {translations.hybridSearch!.disableHybridSearchButtonLabel}
                                </Button>
                            </DisableButton>
                            : <Button
                                variant='contained'
                                data-automationtestid='activenow-button'
                                disabled={
                                    !hybridSearchSimilarityScoreThreshold?.value
                                    || !hybridSearchTopResults?.value
                                    || !HVMFieldConfigurations.some((field) => field.enabled)
                                }
                                onClick={() => dispatch({ type: 'OPEN_DIALOG', payload: isEnabled })}
                            >
                                {translations.hybridSearch!.enableStorefrontButtonLabel}
                            </Button>
                        }
                        {warningMessages.length !== 0
                            && <WarningNote
                                messages={warningMessages}
                                title={warningMessages.length > 1
                                    ? translations.hybridSearch!.hybridSearchInvalidMessageTitle
                                    : ''
                                }
                            />
                        }
                    </Content>
                    <InfoSection>
                        <Box>
                            <Box>
                                <Typography>{translations.hybridSearch!.marketingPagehybridSearchInfoTitle}</Typography>
                                <Icons.ShoppingCartOutlined />
                            </Box>
                            <Typography>{translations.hybridSearch!.marketingPagehybridSearchInfoSubTitle}</Typography>
                        </Box>
                        <Box>
                            <Box>
                                <Typography>{translations.hybridSearch!.marketingPagehybridSearchInfoSectionTitle}</Typography>
                                <Icons.SearchOutlined />
                            </Box>
                            <Typography>{translations.hybridSearch!.marketingPagehybridSearchInfoSectionSubTitle}</Typography>
                        </Box>
                    </InfoSection>
                </Container>
            </MarketingPage>
            <HybridSearchConfirmationDialog
                isEnabled={state.type ?? isEnabled}
                closeDialog={closeDialog}
                open={state.isDialogOpen}
            />
        </>;
    };

export default EnableDisabledHybridSearch;
