import { useReducer } from 'react';
import { UserRole } from '@/enums/user-roles';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ValidationStatus } from '@/enums/validation-status';
import AlertDialog from '@/components/ui/common/action-dialog/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { useAppDispatch, useFeeds, useTranslation, useUser } from '@/store';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { handleErrorAction, handleSuccessAction } from '@/store/responseHandling/action';
import { updateDataSyncAction, getDataSyncStatusIntervalAction } from '@/store/feeds/data-sync-action';
import { FeedActionContainer } from '@/components/ui/pages/data-connectors/data-sources/style/FieldValidationAction.style';

type MenuState = {
    openDialog: boolean;
    loading: boolean;
    validationType: 'CHECK_NEW_FIELD' | 'SKIP_REGEN';
};

type Action =
    | { type: 'SET_CHECK_NEW_FIELD' }
    | { type: 'SET_SKIP_REGEN' }
    | { type: 'SET_FEEDS_INPROCESS_LOADING', payload: boolean }
    | { type: 'RESET' };

const initialState: MenuState = {
    openDialog: false,
    loading: false,
    validationType: 'CHECK_NEW_FIELD',
};

function reducer(state: MenuState, action: Action): MenuState {
    switch (action.type) {
        case 'SET_CHECK_NEW_FIELD':
            return { ...state, openDialog: true, validationType: 'CHECK_NEW_FIELD' };
        case 'SET_SKIP_REGEN':
            return { ...state, openDialog: true, validationType: 'SKIP_REGEN' };
        case 'SET_FEEDS_INPROCESS_LOADING':
            return { ...state, loading: action.payload };
        default: //RESET state
            return initialState;
    }
}

const FieldValidationAction: React.FC<{}> = () => {
    const dataSyncFeed = useFeeds().dataSyncFeed;
    const { translations } = useTranslation();
    const currentUser = useUser();
    const appDispatch = useAppDispatch();
    const [state, dispatch] = useReducer(reducer, initialState);

    const handleClose = () => dispatch({ type: 'RESET' }); //Default state

    const handleAction = async () => {
        try {
            dispatch({ type: 'SET_FEEDS_INPROCESS_LOADING', payload: true });

            await appDispatch(updateDataSyncAction(dataSyncFeed.id ?? 0, {
                ...dataSyncFeed,
                validationStatus: state.validationType === 'CHECK_NEW_FIELD'
                    ? ValidationStatus.WAITING
                    : ValidationStatus.REGEN_DONE,
                validationRequestedBy: currentUser?.email,
                validationMessage: ''
            }));

            appDispatch(handleSuccessAction({
                messages: [translations.dataSources!.validationInitiatedSuccessSnackbarMessage]
            }));

            appDispatch(getDataSyncStatusIntervalAction());
        } catch (err) {
            appDispatch(handleErrorAction({ error: err as Error, showSnackbar: true }));
        } finally {
            dispatch({ type: 'SET_FEEDS_INPROCESS_LOADING', payload: false });
            handleClose();
        }
    };

    return (
        <FeedActionContainer>
            <Box>
                <Box>
                    <Typography>{translations.dataSources!.checkForNewFieldsTitle}</Typography>
                    <Typography>{translations.dataSources!.checkForNewFieldsSubtitle}</Typography>
                    <Button
                        variant='text'
                        endIcon={<Icons.ArrowForwardOutlined />}
                        onClick={() => dispatch({ type: 'SET_CHECK_NEW_FIELD' })}
                    >
                        {translations.dataSources!.checkForNewFieldsButtonLabel}
                    </Button>
                </Box>
                <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                    <Box >
                        <Typography>{translations.dataSources!.checkForNewFieldSkipRegenTitle}  <Icons.LockOutlined fontSize='small' /></Typography>
                        <Typography>{translations.dataSources!.checkForNewFieldsSkipRegenSubtitle}</Typography>
                        <Button
                            variant='text'
                            endIcon={<Icons.ArrowForwardOutlined />}
                            onClick={() => dispatch({ type: 'SET_SKIP_REGEN' })}
                        >
                            {translations.dataSources!.checkForNewFieldsSkipRegenButtonLabel}
                        </Button>
                    </Box>
                </SecuredRoleBasedAccess>
            </Box>
            <AlertDialog
                openDialog={state.openDialog}
                loading={state.loading}
                handleClose={handleClose}
                handleAction={handleAction}
                title={translations.dataSources!.checkForNewFieldsDialogTitle}
                disagreeText={translations.dataSources!.checkForNewFieldsDialogDisagreeText}
                agreeText={translations.dataSources!.checkForNewFieldsDialogAgreeText}
                confirmationText={[
                    ValidationStatus.WAITING,
                    ValidationStatus.RUNNING,
                    ValidationStatus.REGEN_WAITING,
                    ValidationStatus.REGEN_RUNNING,
                    ValidationStatus.PARSER_WAITING,
                    ValidationStatus.PARSER_RUNNING,
                    ValidationStatus.CS_EXPORT_WAITING,
                    ValidationStatus.CS_EXPORT_PENDING,
                    ValidationStatus.REGEN_DONE,
                ].includes(dataSyncFeed.validationStatus)
                    ? translations.dataSources!.checkForNewFieldsDialogInProgressText
                    : translations.dataSources!.checkForNewFieldsDialogConfirmationText}
            />
        </FeedActionContainer>
    );
};

export default FieldValidationAction;
