import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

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
    maxWidth: '100%',
    borderRadius: '4px',
    margin: '0 0 20px 0',
    border: `1px solid ${theme.palette.athos.custom08}`
});

export const Card = styled(Box)({
    maxWidth: '97%',
    borderRadius: '4px',
    margin: '10px auto',
    background: theme.palette.dev.custom05,
    border: `1px solid ${theme.palette.athos.custom08}`
});

export const Title = styled(Box)({
    padding: '16px',
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.athos.main,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const TitleSub = styled(Box)({
    padding: '16px',
    marginBottom: '8px',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    '& > p:nth-of-type(1)': {
        fontSize: '14px',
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

export const SubTitle = styled(Box)({
    padding: '16px',
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.athos.main,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const TitleCard = styled(Box)({
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    padding: '8px 14px 0 14px',
    color: theme.palette.athos.main
});

export const Content = styled(Box)({
    gap: '20px',
    padding: '16px',
    display: 'flex',
    flexWrap: 'wrap',
});

export const Item = styled(Box)({
    width: '45%',
    '& > p:nth-of-type(1)': {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '150%',
        textTransform: 'uppercase',
        color: theme.palette.athos.custom13
    },
    '& > p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '150%',
        color: theme.palette.athos.custom02
    }
});

export const CardItem = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isSelected',

}
)<
    {
        isSelected?: boolean
    }
>((
    {
        isSelected
    }
) => (
    {
        gap: '8px',
        width: '49%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        svg: {
            width: '16px',
            height: '16px',
            fill: isSelected ? theme.palette.green.dark : theme.palette.athos.custom13,
        },
        '& > p:nth-of-type(1)': {
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '150%',
            textTransform: 'capitalize',
            color: isSelected ? theme.palette.athos.main : theme.palette.athos.custom13,
        },
    }
));

export const SubSection = styled(Box)({
    gap: '10px',
    display: 'flex',
    flexWrap: 'wrap',
    margin: '8px 14px'
});

export const SiteContent = styled(Box)({
    gap: '20px',
    padding: '16px',
    display: 'flex',
    flexWrap: 'wrap'
});

export const SiteItem = styled(Box)({
    width: '45%',
    '& > p:nth-of-type(1)': {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '150%',
        textTransform: 'uppercase',
        color: theme.palette.athos.custom13
    },
    '& > p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '150%',
        color: theme.palette.athos.custom02
    }
});

export const SiteDetail = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    '& > div': {
        '& > p:nth-of-type(1)': {
            fontSize: '12px',
            fontWeight: '500',
            lineHeight: '150%',
            textTransform: 'uppercase',
            color: theme.palette.athos.custom13
        },
        '& > p:nth-of-type(2)': {
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '150%',
            color: theme.palette.athos.custom02
        }
    }
});

export const WarningNote = styled(Box)({
    gap: '6px',
    width: '100%',
    display: 'flex',
    flexShrink: '0',
    fontSize: '14px',
    minHeight: '46px',
    maxHeight: '96px',
    fontWeight: '400',
    lineHeight: '150%',
    borderRadius: '4px',
    alignItems: 'center',
    padding: '12px 20px',
    backgroundColor: theme.palette.orange.light5
});
