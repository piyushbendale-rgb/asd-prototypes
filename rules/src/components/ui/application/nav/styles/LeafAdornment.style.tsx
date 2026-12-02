// PROTOTYPE: new — styles for nav/LeafAdornment.tsx (count and status badge on a sub-nav leaf).
import theme from '@/components/theme';
import { styled } from '@mui/material/styles';

export const Count = styled('span')({
    flexShrink: 0,
    fontSize: '14px',
    marginLeft: 'auto',
    paddingLeft: '8px',
    lineHeight: '20px',
    color: theme.palette.athos.custom02,
});

export const StatusBadge = styled('span')({
    flexShrink: 0,
    width: '20px',
    height: '20px',
    display: 'flex',
    marginLeft: 'auto',
    alignItems: 'center',
    borderRadius: '50%',
    justifyContent: 'center',
    color: theme.palette.red.dark2,
    backgroundColor: theme.palette.red.light5,
    border: `1px solid ${theme.palette.red.light2}`,
    '& svg': {
        width: '12px',
        height: '12px',
    },
});
