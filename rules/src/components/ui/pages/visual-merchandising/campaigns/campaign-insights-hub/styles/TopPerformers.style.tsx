import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '33.3%',
    borderRight: '1px solid #D2DEEB' //TODO: color not in palette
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
        background: '#E1F5FE', //TODO: color not in palette
        justifyContent: 'center',
        svg: {
            fontSize: '12px',
            fill: '#1C71BF' //TODO: color not in palette
        }
    },
    p: {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '18px',
        color: theme.palette.athos.custom02,
    }
});
export const DataList = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '8px 2px',
    alignItems: 'center',
    justifyContent: 'flex-start',
    '& p:nth-of-type(1)': {
        width: '50%',
        minWidth: '49%',
        fontSize: '13px',
        fontWeight: '400',
        lineHeight: '18px',
        color: theme.palette.athos.main
    },
    '& p:nth-of-type(2), & p:nth-of-type(3)': {
        width: '15%',
        fontSize: '11px',
        fontWeight: '400',
        lineHeight: '18px',
        color: theme.palette.athos.custom02
    },
    '& p:nth-of-type(4)': {
        width: '20%',
        fontSize: '11px',
        fontWeight: '500',
        lineHeight: '18px',
        color: theme.palette.athos.custom02
    },
});

export const ListHeader = styled(Box)({
    gap: '8px',
    display: 'flex',
    padding: '8px 2px',
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderBottom: '1px solid #D2DEEB', //TODO: color not in palette
    p: {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '18px',
        color: theme.palette.athos.custom02
    },
    '& p:nth-of-type(1)': {
        width: '50%'
    },
    '& p:nth-of-type(2), & p:nth-of-type(3)': {
        width: '15%'
    },
    '& p:nth-of-type(4)': {
        width: '20%'
    },
});

export const TitleLink = styled(Box)({
    '&:hover': {
        cursor: 'pointer',
        textDecoration: 'underline',
        color: theme.palette.athos.custom03
    }
});

export const NoData = styled(Box)({
    gap: '8px',
    display: 'flex',
    fontSize: '12px',
    minHeight: '130px',
    fontWeight: '400',
    lineHeight: '18px',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.palette.athos.custom02
});
