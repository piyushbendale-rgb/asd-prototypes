import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiList from '@/components/ui/common/elements/data-display/List/Index';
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
    minHeight: '250px',
    margin: '0 0 20px 0',
    alignItems: 'center',
    justifyContent: 'space-between'
});

export const Card = styled(Box)({
    width: '48%',
    minHeight: '250px',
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

export const SkeletonBox = styled(Box)({
    span: {
        height: '38px',
        transform: 'none'
    }
});

export const MigrationStepInfo = styled(Box)({
    padding: '16px',
    borderRadius: '4px',
    marginBottom: '16px',
    background: theme.palette.athos.custom07,
    p: {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.main
    }
});

export const InfoTitle = styled(Box)({
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    marginBottom: '16px',
    color: theme.palette.athos.main
});

export const List = styled(MuiList)({
    fontSize: '14px',
    fontWeight: '400',
    marginLeft: '20px',
    lineHeight: '20px',
    listStyle: 'decimal',
    color: theme.palette.athos.main,
    li: {
        margin: '0',
        padding: '0',
        display: 'list-item',
        div: {
            margin: '0',
            span: {
                fontSize: '14px',
                fontWeight: '400',
                lineHeight: '20px',
                color: theme.palette.athos.main
            }
        }
    }
});
