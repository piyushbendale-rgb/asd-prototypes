import { useState } from 'react';
import theme from '@/components/theme';
import { useRouter } from 'next/router';
import { closeSnackbarAction } from '@/store/snackbar/action';
import { useAppDispatch, useSnackbar, useTranslation } from '@/store';
import Button from '@/components/ui/common/elements/input/Button/Index';
import ResponseContainer from '@/components/ui/common/response-container/Index';
import SnackbarWithAlert from '@/components/ui/common/elements/feedback/Snackbar/SnackbarWithAlert';

const Snackbar = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { snackbar } = useSnackbar();
    const router = useRouter();
    const snackbarAction = snackbar.action || 'dismiss';
    const [isMultiErrorsDialogOpen, setIsMultiErrorsDialogOpen] = useState(false);

    const onRefresh = () => {
        //TODO: If unauthorized then redirect back to login page
        router.reload(); // Reload the current page
    };
    const onDismiss = () => {
        appDispatch(closeSnackbarAction());
    };

    const actions: any = {
        dismiss: {
            label: translations.application!.snackbar.actionButtonDismiss,
            action: onDismiss,
        },
        refresh: {
            label: translations.application!.snackbar.actionButtonRefresh,
            action: onRefresh,
        },
    };

    const action = (
        <Button
            variant="text"
            size="small"
            onClick={actions[snackbarAction].action}
            data-automationtestid='dismiss-button'
        >
            {actions[snackbarAction].label}
        </Button>
    );

    return (
        <SnackbarWithAlert
            snackbarProps={{
                ...(isMultiErrorsDialogOpen ? {} : {
                    autoHideDuration: snackbar.severity === 'error'
                        ? 8000
                        : 5000
                }),
                anchorOrigin: { vertical: 'bottom', horizontal: 'center' },
                open: snackbar.open,
                onClose: actions['dismiss'].action
            }}
            alertProps={{
                onClose: actions['dismiss'].action,
                icon: false,
                elevation: 6,
                action,
                severity: snackbar.severity,
                sx: {
                    ...(snackbar.severity === 'error' ? {
                        width: '600px', gap: '0',
                        '& .MuiAlert-message': {
                            width: '100%',
                            overflow: 'hidden',
                        },
                        '&& .MuiListItemText-root': {
                            'span': {
                                width: '370px',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis'
                            }
                        }
                    } : snackbar.severity === 'success' || snackbar.severity === 'info' ? {
                        '&&& .MuiAlert-message': {
                            span: {
                                color: theme.palette.primary.contrastText
                            }
                        },
                        '& .MuiAlert-action': {
                            Button: {
                                color: theme.palette.primary.contrastText
                            }
                        }
                    } : {})
                },
                children: <ResponseContainer
                    messages={snackbar.messages}
                    seeMoreButtonLabel={translations.application!.button.seeMoreLabel}
                    severity={snackbar.severity}
                    setIsMultiErrorsDialogOpen={(open: boolean) => setIsMultiErrorsDialogOpen(open)}
                    responseDialogTitle={translations.application!.errorFramework.errorDialogTitle}
                    responseDialogDismissButtonLabel={translations.application!.errorFramework.responseDialogDismissButtonLabel}
                    multipleErrorMessageString={translations.application!.error.multipleErrors}
                    prefixErrorText={translations.application!.errorFramework.prefixErrorText}
                />
            }}
        />
    );
};

export default Snackbar;
