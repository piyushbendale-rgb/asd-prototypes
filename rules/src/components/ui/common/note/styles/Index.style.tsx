import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Note = styled(Box)({
    gap: '6px',
    width: '100%',
    padding: '12px 32px',
    height: 'max-content',
    display: 'inline-flex',
    justifyContent: 'start',
    alignItems: 'flex-start',
    background: theme.palette.athos.custom04,
    '& span': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '20px',
        color: theme.palette.greyColor.dark2,
    },

    '& p': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        color: theme.palette.greyColor.dark2,
    }
});
