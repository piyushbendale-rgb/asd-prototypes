// PROTOTYPE: modified from management-console@01ecf895d — sizes and spacing of the Recommendation Rules prototype's
// header (rules-home/styles Breadcrumbs): 12px / 1.5 crumbs in athos.custom02, 12px chevron, 8px gaps, 8px to the title.
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { Breadcrumbs as MuiBreadCrumbs, styled } from '@mui/material';

export const Container = styled(Box)({
    gap: '8px',
    display: 'flex',
    alignItems: 'center',
    marginBottom: '8px',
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
    height: '18px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    p: {
        fontSize: '12px',
        lineHeight: 1.5,
        color: theme.palette.athos.custom02,
    },
    '& .MuiBreadcrumbs-separator': {
        margin: '0 8px',
        color: theme.palette.athos.custom02,
    },
    '& .MuiBreadcrumbs-separator svg': {
        fontSize: '12px',
    },
});
