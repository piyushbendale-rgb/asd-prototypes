import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const SeedContainer = styled(Box)({
    padding: '16px',
    borderRadius: '8px',
    backgroundColor: theme.palette.red.contrastText
});

export const SeedProductContainer = styled(Box)({
    marginTop: '16px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.greyColor.light2}`
});

export const ImageMediaContainer = styled(Box)({
    gap: '5px',
    display: 'flex',
    alignItems: 'center',
    '& div:nth-of-type(1)': {
        flexShrink: 0,
        maxWidth: '40px',
        img: {
            width: '24px',
            height: '24px',
            borderRadius: '4px'
        }
    },
    p: {
        fontSize: '12px',
        wordWrap: 'break-word',
        color: alpha(theme.palette.red.darkContrastText, 0.57)
    }
});
