import theme from '@/components/theme';
import { styled, alpha } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const IntegrationTypeContainer = styled(Box)({
    gap: '16px',
    padding: '16px 24px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    '& > p:first-of-type': {
        flexBasis: '100%',
        fontSize: '14px',
        fontWeight: '400',
        color: theme.palette.athos.custom02
    },
});

export const IntegrationTypeCard = styled(Box)<
    {
        selected: boolean;
    }
>(
    (
        {
            selected
        }
    ) => (
        {
            gap: '16px',
            width: 'calc(50% - 8px)',
            padding: '16px',
            fontSize: '16px',
            cursor: 'pointer',
            fontWeight: '500',
            textAlign: 'left',
            minHeight: '133px',
            borderRadius: '4px',
            backgroundColor: selected ? alpha(theme.palette.info.main, 0.08) : 'none',
            color: selected ? theme.palette.athos.custom03 : theme.palette.athos.custom02,
            border: `1px solid ${selected ? theme.palette.athos.custom03 : theme.palette.athos.custom07}`,
            '&:hover': {
                color: theme.palette.athos.custom03,
                backgroundColor: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            },
            '& > p': {
                fontSize: '14px',
                marginTop: '6px',
                fontWeight: '400'
            },
            '& .MuiFormControl-root': {
                marginTop: '8px',
                background: theme.palette.primary.contrastText
            }
        }
    )
);
