import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Section = styled(Box)({
    gap: '10px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    '& > p:nth-of-type(1)': {
        flexGrow: 1,
        fontWeight: 700,
        fontSize: '20px',
        lineHeight: '32px',
        textAlign: 'center',
        color: theme.palette.primary.main
    }
});

export const FilterBox = styled(Box)({
    gap: '10px',
    display: 'flex',
    flexWrap: 'wrap',
    marginBottom: '16px',
    padding: '16px 24px',
    borderRadius: '4px',
    alignSelf: 'stretch',
    alignItems: 'flex-start',
    background: theme.palette.primary.contrastText,
    '& > button:nth-of-type(1)': {
        minWidth: '115px',
        background: theme.palette.athos.custom03,
        color: theme.palette.primary.contrastText,
        svg: {
            width: '20px',
            marginRight: '5px'
        },
        '& > p:nth-of-type(1)': {
            gap: '5px',
            display: 'flex',
            fontWeight: 500,
            fontSize: '14px',
            alignItems: 'center'
        }
    },
    '& > div:nth-of-type(2)': {
        gap: '10px',
        width: '100%',
        marginBottom: '0px'
    }
});

export const ProductCountBox = styled(Box)({
    gap: '5px',
    display: 'flex',
    alignItems: 'center',
    '& > div:nth-of-type(1)': {
        cursor: 'pointer',
        width: '150px',
    }
});
