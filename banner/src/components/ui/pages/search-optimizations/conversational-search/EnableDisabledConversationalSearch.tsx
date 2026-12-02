import React, { useReducer } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { useAppSelector, RootState, useTranslation } from '@/store';
import WarningNote from '@/components/ui/common/warning-note/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MarketingPage from '@/components/ui/common/marketing-page/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ConversationalSearchConfirmationDialog from './ConversationalSearchConfirmationDialog';
import SessionUsageStats from '@/components/ui/pages/search-optimizations/conversational-search/SessionUsageStats';
import { DisableButton, Container, Content, SessionLimitContainer } from '@/components/ui/pages/search-optimizations/conversational-search/styles/EnableDisabledConversationalSearch.style';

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
            return { ...state, isDialogOpen: false, type: null };
        case 'RESET':
        default:
            return initialState;
    }
}

const EnableDisabledConversationalSearch: React.FC<
    {
        isEnabled: boolean,
    }
> = (
    {
        isEnabled
    }
) => {
        const { translations } = useTranslation();
        const [state, dispatch] = useReducer(reducer, initialState);
        const closeDialog = () => dispatch({ type: 'CLOSE_DIALOG' });
        const { conversationalSearch } = useAppSelector((state: RootState) => state.conversationalSearchState);
        const { HVMFieldConfigurations } = useAppSelector((state: RootState) => state.HVMFieldConfigurationsState);

        //Warning Message
        const warningMessages: string[] = [];
        if (!conversationalSearch?.greetingMessage
            || !conversationalSearch?.aboutStore
            || !conversationalSearch?.topCategories) {
            warningMessages.push(translations.conversationalSearch!.conversationalSearchFieldInvalidMessage);
        }
        if (!HVMFieldConfigurations.some((field) => field.enabled)) {
            warningMessages.push(translations.conversationalSearch!.hvmFieldConfigurationsFieldInvalidMessage);
        }

        return <>
            <MarketingPage
                headerTitle={translations.conversationalSearch!.marketingPageHeaderTitle}
                headerIcon='QuestionAnswerOutlined'
            >
                <Container>
                    <Content>
                        {isEnabled
                            ? <Box>
                                <Typography>{translations.conversationalSearch!.publishedMarketingBannerTitle}</Typography>
                                <Typography>{translations.conversationalSearch!.publishedMarketingPageSubTitle}</Typography>
                            </Box>
                            : <Box>
                                <Typography>{translations.conversationalSearch!.marketingBannerTitle}</Typography>
                                <Typography>{translations.conversationalSearch!.marketingPageSubTitle}</Typography>
                            </Box>
                        }
                        {isEnabled
                            ? <DisableButton>
                                <Button
                                    variant='outlined'
                                    data-automationtestid='disable-button'
                                    startIcon={<Icons.QuestionAnswerOutlined />}
                                    onClick={() => dispatch({ type: 'OPEN_DIALOG', payload: isEnabled })}
                                >
                                    {translations.conversationalSearch!.disableConversationalSearchButtonLabel}
                                </Button>
                            </DisableButton>
                            : <Button
                                variant='contained'
                                data-automationtestid='activenow-button'
                                startIcon={<Icons.QuestionAnswerOutlined />}
                                disabled={
                                    !conversationalSearch?.greetingMessage
                                    || !conversationalSearch?.aboutStore
                                    || !conversationalSearch?.topCategories
                                    || !HVMFieldConfigurations.some((field) => field.enabled)
                                }
                                onClick={() => dispatch({ type: 'OPEN_DIALOG', payload: isEnabled })}
                            >
                                {translations.conversationalSearch!.enableStorefrontButtonLabel}
                            </Button>
                        }
                        {warningMessages.length !== 0
                            && <WarningNote messages={warningMessages} />
                        }
                    </Content>
                </Container>
            </MarketingPage>
            {isEnabled
                && <SessionLimitContainer>
                    <SessionUsageStats />
                </SessionLimitContainer>
            }
            <ConversationalSearchConfirmationDialog
                isEnabled={isEnabled}
                closeDialog={closeDialog}
                open={state.isDialogOpen}
            />
        </>;
    };

export default EnableDisabledConversationalSearch;
