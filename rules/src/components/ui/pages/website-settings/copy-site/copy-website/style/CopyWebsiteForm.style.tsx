import theme from '@/components/theme';
import { styled, TabProps } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiTab from '@/components/ui/common/elements/navigation/Tabs/Tab';

export const ButtonContainer = styled(Box)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    '&& div': {
        gap: '10px',
        display: 'flex'
    }
});

export const BodyWrapper = styled(Box)({
    padding: '0 30px',
    '@media(max-height: 898px)': {
        maxHeight: '500px !important'
    },
    '@media(max-height: 797px)': {
        maxHeight: '400px !important'
    },
    '@media(max-height: 697px)': {
        maxHeight: '300px !important'
    },
    '@media(max-height: 597px)': {
        maxHeight: '200px !important'
    },
    '@media(max-height: 497px)': {
        maxHeight: '100px !important'
    },
});

export const Tab = styled(MuiTab,
    {
        shouldForwardProp: (prop) => prop !== 'isCompleted',

    }
)
    <
        TabProps
        & {
            isCompleted?: boolean
        }
    >
    (
        (
            {
                isCompleted = false
            }
        ) => (
            {
                padding: '8px',
                fontSize: '12px',
                borderRadius: '0',
                textAlign: 'left',
                alignItems: 'flex-start',
                minWidth: '16.6% !important',
                maxWidth: '16.6% !important',
                backgroundColor: 'transparent',
                cursor: isCompleted ? 'pointer' : 'not-allowed',
                borderTop: `5px solid ${isCompleted ? theme.palette.athos.main : theme.palette.athos.custom08}`,
                '&&&.Mui-selected': {
                    padding: '8px',
                    cursor: 'pointer',
                    borderRadius: '0',
                    backgroundColor: 'transparent',
                    color: theme.palette.athos.custom03,
                    borderTop: `5px solid ${theme.palette.athos.custom03}`,
                },
            }
        ));
