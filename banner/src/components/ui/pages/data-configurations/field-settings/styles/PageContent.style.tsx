import theme from '@/components/theme';
import { alpha, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const PageContainer = styled(Box)({
    width: '100%',
    '& > :first-of-type': {
        width: 'auto'
    }
});

export const Loader = styled('span')({
    '&&& > span': {
        top: '3px',
        marginRight: '10px',
        position: 'relative',
        width: '14px !important',
        height: '14px !important',
    },
    svg: {
        width: '14px',
        height: '14px',
        color: '#008DD4' //TODO: Color not in palette
    }
});

export const Container = styled(Box)({
    gap: 2,
    display: 'flex',
    margin: '10px 0 0 28px',
    p: {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '24px',
        paddingRight: '16px',
        color: theme.palette.primary.main
    },
});

export const InfoBanner = styled(Box)({
    borderRadius: '4px',
    padding: '6px 13px',
    margin: '10px 0 12px 24px',
    width: 'calc(100% - 50px)',
    background: alpha(theme.palette.orange.dark3, 0.08),
    span: {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '16px',
        color: theme.palette.primary.main,
        div: {
            display: ' inline'
        }
    },
});

export const FieldUpdateStatusMessage = styled(Box)({
    gap: 2,
    flexGrow: 1,
    display: 'flex',
    paddingRight: '20px',
    alignItems: 'center',
    justifyContent: 'flex-end',
    p: {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '24px',
        paddingRight: '10px'
    },
    svg: {
        width: '20px',
        height: '20px'
    }
});
