import theme from '@/components/theme';
import { Paper, styled } from '@mui/material';

export const LockedPaper = styled(Paper)({
    gap: '10px',
    zIndex: '9',
    bottom: '10px',
    display: 'flex',
    height: '160px',
    padding: '16px',
    fontWeight: 500,
    fontSize: '16px',
    position: 'sticky',
    lineHeight: '130%',
    marginLeft: '16px',
    borderRadius: '4px',
    textAlign: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    width: 'calc(383px - 32px)',
    color: theme.palette.athos.custom02,
    background: theme.palette.athos.custom08,
    svg: {
        color: theme.palette.orange.dark4,
    },
    '& p:nth-of-type(1)': {
        fontSize: '16px',
        fontWeight: '500',
        whiteSpace: 'normal',
        color: theme.palette.athos.custom02,
    },
    '& p:nth-of-type(2)': {
        width: '289px',
        fontSize: '12px',
        fontWeight: '400',
        whiteSpace: 'normal',
        color: theme.palette.athos.custom02,
    },
});
