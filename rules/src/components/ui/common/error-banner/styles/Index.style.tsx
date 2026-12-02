import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';


export const ErrorAlert = styled(Box)({
    gap: '6px',
    display: 'flex',
    flexShrink: '0',
    minHeight: '46px',
    maxHeight: '96px',
    alignItems: 'center',
    padding: '12px 32px',
    justifyContent: 'center',
    backgroundColor: theme.palette.orange.light5,

    '& li': {
        '& span': {
            width: '700px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            ' @media(max-width: 1024px)': {
                width: '500px'
            }
        }
    }
});
