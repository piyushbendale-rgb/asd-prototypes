import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const ListHeader = styled(Box)({
    gap: '10px',
    width: '100%',
    display: 'flex',
    cursor: 'pointer',
    marginBottom: '5px',
    paddingBottom: '10px',
    justifyContent: 'space-between',
    '& > p:nth-of-type(1)': {
        fontSize: '16px',
        fontWeight: '700',
        lineHeight: '28px',
        color: theme.palette.athos.custom02,
    },
    '& button': {
        padding: '0px',
        background: 'transparent',
        color: theme.palette.athos.custom02
    }
});

export const ListContent = styled(Box)({
    gap: '10px',
    width: '100%',
    display: 'flex',
    alignContent: 'center',
    margin: '4px 8px 4px 8px'
});
