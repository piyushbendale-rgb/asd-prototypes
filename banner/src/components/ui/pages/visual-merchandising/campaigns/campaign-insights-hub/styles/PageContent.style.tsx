import { styled } from '@mui/material';
import theme from '@/components/theme';
import CommonLink from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    borderRadius: '4px',
    width: 'calc(100% - 48px)',
    margin: '0 24px 12px 24px',
    border: '1px solid #D2DEEB', //TODO: color not in palette
});

export const Header = styled(Box)({
    display: 'flex',
    padding: '8px 16px',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '1px solid #D2DEEB' //TODO: color not in palette
});

export const Title = styled(Box)({
    fontSize: '13px',
    fontWeight: '500',
    lineHeight: '18px',
    textTransform: 'uppercase',
    color: theme.palette.athos.custom02,
});

export const IconWrapper = styled(Box)({
    gap: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
});

export const DateButton = styled(Box)({
    width: '100%',
    height: '100%',
    display: 'flex',
    borderRadius: '4px',
    justifyContent: 'flex-end',
    border: `1px solid ${theme.palette.athos.custom08}`,
    button: {
        padding: '8px 12px',
        borderRadius: '4px',
        color: theme.palette.athos.main,
        background: theme.palette.primary.contrastText,
        '&:hover': {
            background: theme.palette.primary.contrastText
        }
    }
});

export const SectionWrapper = styled(Box)({
    display: 'flex',
    overflow: 'hidden',
    position: 'relative',
    alignItems: 'space-between'
});

export const Link = styled(CommonLink)({
    height: '30px',
    display: 'flex',
    minWidth: '30px',
    borderRadius: '4px',
    alignItems: 'center',
    justifyContent: 'center',
    border: `1px solid ${theme.palette.athos.custom08}`,
    svg: {
        width: '16px',
        height: '16px',
        fill: theme.palette.athos.main
    }
});
