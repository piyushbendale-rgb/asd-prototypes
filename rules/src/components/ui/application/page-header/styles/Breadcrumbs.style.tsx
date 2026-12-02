import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { Breadcrumbs as MuiBreadCrumbs, styled } from '@mui/material';

export const Container = styled(Box)({
    gap: '8px',
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px',
    button: {
        padding: '0',
        width: '24px',
        height: '24px',
        svg: {
            width: '22px',
            height: '22px',
        }
    }
});

export const Items = styled(MuiBreadCrumbs)({
    width: '100%',
    height: '16px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    p: {
        fontSize: '14px',
        lineHeight: '22px',
        color: theme.palette.greyColor.dark,
    }
});
