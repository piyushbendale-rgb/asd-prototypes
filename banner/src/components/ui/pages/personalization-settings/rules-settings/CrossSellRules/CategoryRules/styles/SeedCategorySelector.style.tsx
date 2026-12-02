import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const SeedCategorySelectorContainer = styled(Box)({
    gap: '8px',
    display: 'flex',
    fontSize: '14px',
    alignItems: 'center',
    padding: '16px 32px 8px'
});

export const MediaContainer = styled(Box)({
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
        color: alpha(theme.palette.red.darkContrastText, 0.57),
        '& div:nth-of-type(1)': {
            maxWidth: '166px'
        }
    }
});

export const SmallCategoryImageMediaContainer = styled(Box)({
    flexShrink: 0,
    maxWidth: '40px',
    borderRadius: '4px',
    img: {
        height: '30px'
    }
});
