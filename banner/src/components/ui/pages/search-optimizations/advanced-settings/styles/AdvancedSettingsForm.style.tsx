import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Section = styled(Box)({
    width: '100%',
    margin: '24px 0',
    minWidth: '920px',
    overflowX: 'auto',
    maxWidth: '1440px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom07}`
});

export const SubSection = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'shadow' && prop !== 'checked',

}
)<
    {
        shadow?: boolean,
        checked?: boolean
    }
>((
    {
        shadow = false,
        checked = false
    }
) => (
    {
        margin: '8px 20px',
        '& .MuiFormHelperText-root': {
            minHeight: 'auto'
        },
        ...(shadow ? (checked
            ? {
                borderRadius: '4px',
                background: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            }
            : {
                borderRadius: '4px',
                background: theme.palette.primary.contrastText,
                border: `1px solid ${theme.palette.athos.custom07}`
            })
            : {}
        )
    }
));

export const TitleBox = styled(Box)({
    gap: '10px',
    display: 'flex',
    alignItems: 'center',
    alignSelf: 'stretch'
});

export const Title = styled(Typography)({
    flexGrow: 1,
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.athos.main,
});
