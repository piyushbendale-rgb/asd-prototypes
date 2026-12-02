// PROTOTYPE: modified from management-console@01ecf895d — adds Actions (the optional buttons beside the page title),
// and takes the Recommendation Rules prototype's header spacing (rules-home/styles Header, Title, SubTitle):
// 16px 24px padding, subtitle right under the title at 14px / 1.5, at most 641px wide.
import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    display: 'inline-flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    padding: '16px 24px',
});

export const Wrapper = styled(Box)({
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
});

export const Content = styled(Box)({
    gap: 0,
    width: '100%',
    display: 'inline-flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    '& > p:nth-of-type(1)': {
        width: '100%',
        height: '32px',
        fontSize: '24px',
        fontWeight: '500',
        lineHeight: '32px',
        color: theme.palette.primary.main
    },
    '& > p:nth-of-type(2)': {
        width: '100%',
        maxWidth: '641px',
        height: 'auto',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: 1.5,
        color: theme.palette.athos.custom02
    }
});

// PROTOTYPE: buttons and links beside the title, top-aligned with it.
export const Actions = styled(Box)({
    gap: '24px',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    whiteSpace: 'nowrap',
});
