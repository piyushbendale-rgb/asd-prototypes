import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '33.3%'
});

export const Header = styled(Box)({
    gap: '12px',
    display: 'flex',
    padding: '8px',
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderBottom: '1px solid #D2DEEB', //TODO: color not in palette
    span: {
        width: '24px',
        height: '24px',
        display: 'flex',
        borderRadius: '4px',
        alignItems: 'center',
        background: '#F1F8E9', //TODO: color not in palette
        justifyContent: 'center',
        svg: {
            fontSize: '12px',
            fill: '#33691E' //TODO: color not in palette
        }
    },
    p: {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '18px',
        color: theme.palette.athos.custom02
    }
});

export const DataList = styled(Box)({
    display: 'flex',
    padding: '8px 2px',
    alignItems: 'center',
    justifyContent: 'space-between',
    '& p:nth-of-type(1)': {
        fontSize: '11px',
        fontWeight: '400',
        lineHeight: '18px',
        color: theme.palette.athos.main
    },
    '& p:nth-of-type(2)': {
        fontSize: '11px',
        fontWeight: '500',
        lineHeight: '18px',
        color: theme.palette.athos.custom02
    },
});

export const Wrapper = styled(Box)({
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    '& > div:nth-of-type(1)': {
        width: '50%',
        minHeight: '160px',
        borderRight: '1px solid #D2DEEB',
    },
    '& > div:nth-of-type(2)': {
        width: '50%'
    }
});

export const ListHeader = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '8px 0px',
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderBottom: '1px solid #D2DEEB', //TODO: color not in palette
    p: {
        fontSize: '11px',
        fontWeight: '400',
        lineHeight: '18px',
        padding: '0 4px',
        color: theme.palette.athos.custom02
    }
});
