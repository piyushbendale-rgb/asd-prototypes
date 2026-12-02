import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const PageButtonContainer = styled(Box)({
    flexShrink: 0,
    width: '100%',
    display: 'flex',
    padding: '16px 0',
    alignItems: 'flex-start',
    justifyContent: 'space-between'
});

export const TabHeader = styled(Box)({
    margin: '0px 24px',
    width: 'calc(100% - 48px)',
    '& > div': {
        padding: 0,
        borderBottom: `1px solid ${theme.palette.athos.custom07}`
    }
});

export const TabContent = styled(Box)({
    margin: '0px 24px',
    width: 'calc(100% - 48px)',
    '& > div': {
        padding: 0
    }
});

export const Dialog = styled(CommonDialog)<
    {
        type: string;
    }
>(
    (
        {
            type
        }
    ) => (
        {
            '& .MuiDialog-paper': {
                borderRadius: '0px',
                ': not(.MuiDialog-paperFullScreen)': {
                    margin: '10px',
                    overflowX: 'hidden',
                    maxHeight: 'calc(100% - 10px)',
                    width: type === 'profileEditor' ? '100%' : '896px',
                    minHeight: type === 'profileEditor' ? '95vh' : 'auto',
                    maxWidth: type === 'profileEditor' ? '1360px' : '896px',
                }
            },
            '& .MuiDialogTitle-root': {
                display: 'flex',
                fontSize: '20px',
                fontWeight: '500',
                lineHeight: '32px',
                padding: '24px 32px',
                alignItems: 'flex-start',
                color: theme.palette.greyColor.dark3,
                width: type === 'profileEditor' ? '100%' : '896px',
                borderBottom: `2px solid ${theme.palette.greyColor.light3}`,
            },
            '& .MuiDialogContent-root': {
                padding: '0px'
            },
            '& .MuiDialog-container': {
                alignItems: type === 'profileEditor' ? 'flex-start' : 'center',
            }
        })
);

export const TableTitle = styled(Box)({
    fontWeight: 600,
    padding: '24px 0 0 0',
    color: theme.palette.primary.main
});

export const TabWithIcon = styled(Tab,
    {
        shouldForwardProp: (prop) => prop !== 'isError',
    }
)<
    {
        isError: boolean
    }
>((
    {
        isError
    }
) => (
    {
        flexDirection: 'row',
        ...(isError && {
            '&&&&': {
                backgroundColor: alpha(theme.palette.red.dark2, 0.30),
            },
        }),
        '& svg': {
            width: 16,
            height: 16,
            fill: theme.palette.deepOrange.dark4,
        },
    }
));
