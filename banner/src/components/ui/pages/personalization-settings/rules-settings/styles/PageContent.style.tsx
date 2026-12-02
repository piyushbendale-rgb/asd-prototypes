import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Button from '@/components/ui/common/elements/input/Button/Index';
import CommonTabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';

export const PageButtonContainer = styled(Box)({
    flexShrink: 0,
    width: '100%',
    display: 'flex',
    padding: '16px 0',
    alignItems: 'flex-start',
    justifyContent: 'space-between'
});

export const Tabs = styled(CommonTabs)({
    flex: 1,
    minWidth: 0,
    padding: '16px 0 0 16px',
    '& .MuiTabs-flexContainer': {
        flexWrap: 'wrap',
    },
    '& .MuiTab-root:nth-of-type(6)': {
        color: theme.palette.deepOrange.dark4,
        backgroundColor: alpha(theme.palette.orange.dark3, 0.08),
        display: 'inline',
        svg: {
            top: '3px',
            fontSize: '16px',
            position: 'relative'
        },
        '&.Mui-selected': {
            backgroundColor: alpha(theme.palette.orange.dark3, 0.08)
        },
    },
});

export const TabHeader = styled(Box)({
    display: 'flex',
    margin: '0px 24px',
    alignItems: 'flex-start',
    width: 'calc(100% - 48px)',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom07}`,
    '& > div': {
        padding: 0
    }
});

export const TabContent = styled(Box)({
    margin: '0px 24px',
    width: 'calc(100% - 48px)',
    '& > div': {
        padding: 0
    }
});

export const TabWithIcon = styled(Tab)({
    flexDirection: 'row',
    backgroundColor: alpha(theme.palette.orange.dark3, 0.08),
    gap: 0,
    svg: {
        width: '16px',
        height: '16px',
        fill: theme.palette.deepOrange.dark4
    },
    '&&.Mui-selected': {
        backgroundColor: alpha(theme.palette.orange.dark3, 0.08)
    }
});

export const TitleContainer = styled(Box)({
    minHeight: '300px',
    '& > p': {
        fontWeight: 500,
        color: theme.palette.primary.main
    },
    ul: {
        fontSize: '14px',
        paddingLeft: '22px',
        listStyleType: 'number',
        color: theme.palette.athos.custom02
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

export const StatusLabel = styled(Button)({
    color: theme.palette.athos.custom10,
    fontWeight: 500,
    fontSize: '12px',
    padding: 0,
    whiteSpace: 'nowrap'
});

export const StatusContainer = styled(Box)({
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
});

export const MarketingContainer = styled(Box)({
    marginTop: '15px',
    width: '100%',
    marginInline: '24px'
});
