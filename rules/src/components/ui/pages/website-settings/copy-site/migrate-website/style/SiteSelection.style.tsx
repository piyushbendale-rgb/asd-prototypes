import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import ListItem from '@/components/ui/common/elements/data-display/List/ListItem';

export const Container = styled(Box)({
    maxWidth: '920px',
    margin: '0 auto'
});

export const TitleBox = styled(Box)({
    marginBottom: '8px',
    '& > p:nth-of-type(1)': {
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.main
    },
    '& > p:nth-of-type(2)': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    }
});

export const Wrapper = styled(Box)({
    gap: '10px',
    display: 'flex',
    maxWidth: '100%',
    margin: '0 0 20px 0',
    minHeight: '400px',
    alignItems: 'center',
    justifyContent: 'space-between'
});

export const Card = styled(Box)({
    width: '48%',
    minHeight: '400px',
    padding: '8px 16px',
    borderRadius: '4px',
    border: `1px solid ${theme.palette.athos.custom08}`,
    '&&  .MuiFormControl-root': {
        width: '100%'
    }
});

export const TitleCard = styled(Box)({
    marginBottom: '8px',
    '& > p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.main
    },
    '& > p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    }
});

export const Option = styled(ListItem)({
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(1, 2),
    justifyContent: 'space-between',
    '& > div:nth-of-type(1)': {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    }
});

export const LabelBox = styled(Box)({
    flexGrow: 1,
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis'
});

export const IdBox = styled(Box)({
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    marginLeft: theme.spacing(2),
    color: theme.palette.text.secondary
});

export const CreateBlock = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    marginBottom: '20px',
    justifyContent: 'space-between',
    '& > Button': {
        color: theme.palette.athos.custom03
    },
    '& > div:nth-of-type(1)': {
        cursor: 'pointer',
        svg: {
            width: '16px',
            height: '16px',
            fill: theme.palette.deepOrange.dark4
        }
    }
});

export const SkeletonBox = styled(Box)({
    span: {
        height: '38px',
        transform: 'none'
    }
});
