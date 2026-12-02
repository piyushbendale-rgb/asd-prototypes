import MuiCard from '@/components/ui/common/elements/surface/Card';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { CardHeader as MuiHeader, CardContent as MuiCardContent, styled } from '@mui/material';

export const Card = styled(MuiCard, {
    shouldForwardProp: (prop) => prop !== 'isSelected'
})<
    {
        isSelected?: boolean
    }
>((
    {
        theme,
        isSelected = false
    }
) => (
    {
        width: '31%',
        cursor: 'pointer',
        padding: '16px',
        backgroundColor: isSelected ? theme.palette.dev.custom05 : 'inherit',
        border: `1px solid ${isSelected ? theme.palette.athos.custom03 : theme.palette.athos.custom08}`,
        '@media (max-height: 730px)': {
            padding: '10px 16px'
        },
        '&:hover': {
            opacity: isSelected ? '1' : '0.8',
            backgroundColor: theme.palette.dev.custom05,
            border: `1px solid ${theme.palette.athos.custom03}`,
            svg: {
                path: {
                    fill: theme.palette.athos.custom03
                }
            },
            '&& span': {
                color: theme.palette.athos.custom03,
            }
        }
    }
));

export const CardHeader = styled(MuiHeader, {
    shouldForwardProp: (prop) => prop !== 'isSelected'
})<
    {
        isSelected?: boolean
    }
>((
    {
        theme,
        isSelected = false
    }
) => ({
    padding: '0 0 16px 0',
    svg: {
        path: {
            fill: theme.palette.primary.main
        }
    },
    '@media (max-height: 730px)': {
        padding: '0 0 8px 0'
    },
    '& > :first-of-type': {
        '& > :first-of-type': {
            fontSize: '14px',
            fontWeight: 500,
            lineHeight: '28px',
            color: isSelected ? theme.palette.athos.custom03 : theme.palette.primary.main,
        }
    },
    '& > div:nth-of-type(2)': {
        margin: 0
    },
}));

export const CardContent = styled(MuiCardContent)({
    padding: 0
});

export const CardSubtitle = styled(Typography)(({ theme }) => ({
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '20px',
    color: theme.palette.athos.custom02
}));
