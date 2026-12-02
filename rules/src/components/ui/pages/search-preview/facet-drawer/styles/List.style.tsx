import theme from '@/components/theme';
import { styled } from '@mui/material';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';

export const FilterContainer = styled(Box)({
    marginBottom: '10px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
});

export const ListHeader = styled(Box)({
    gap: '10px',
    width: '100%',
    display: 'flex',
    cursor: 'pointer',
    marginBottom: '5px',
    paddingBottom: '10px',
    justifyContent: 'space-between',
    '& > p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '600',
        lineHeight: '28px',
        overflow: 'hidden',
        WebkitLineClamp: '1',
        textOverflow: 'ellipsis',
        color: theme.palette.athos.custom02,
    },
    '& button': {
        padding: '0px',
        background: 'transparent',
        color: theme.palette.athos.custom02
    }
});

export const ListContent = styled(Box)({
    gap: '10px',
    width: '100%',
    display: 'flex',
    minHeight: '40px',
    cursor: 'pointer',
    padding: '4px 8px',
    alignItems: 'center',
    '& > span:nth-of-type(1)': {
        padding: '0',
        width: '20px',
        height: '20px',
        overflow: 'hidden',
        borderRadius: '0px',
    },
    '& > p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '20px',
        overflow: 'hidden',
        whiteSpace: 'normal',
        textOverflow: 'ellipsis',
        color: theme.palette.athos.custom02,
    },
    '&:hover': {
        background: theme.palette.deepPurple.accent1
    }
});

export const ShowMoreLink = styled(Link)({
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '36px',
    textAlign: 'center',
    textDecorationLine: 'underline',
    color: theme.palette.athos.custom03
});
