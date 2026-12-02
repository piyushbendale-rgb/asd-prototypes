import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import CommonIconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const IconButton = styled(CommonIconButton,
    {
        shouldForwardProp: (prop) => prop !== 'isAdded',
    }
)<
    {
        isAdded: boolean,
    }
>((
    {
        isAdded
    }
) => (
    {
        borderRadius: '4px',
        transition: 'all 0.3s',
        '&:hover': {
            color: theme.palette.primary.contrastText,
            background: isAdded ? theme.palette.error.main : theme.palette.info.main
        },
    }
));

export const FlexContainer = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
});

export const ContentBox = styled(Box)({
    flex: 1,
    height: '60px',
    minWidth: '20px',
    paddingInline: '12px'
});

export const TitleBox = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between'
});

export const Section = styled(Box)({
    gap: '8px',
    display: 'flex',
    paddingBlock: '8px',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
});

export const SkuSection = styled(Section)({
    '& p:nth-of-type(1)': {
        fontSize: '13px'
    },
    '& p:nth-of-type(2)': {
        fontSize: '12px'
    }
});

export const SiblingPopupContainer = styled(Box)({
    minWidth: '100%',
    background: theme.palette.primary.contrastText
});

export const CardMediaBox = styled(Box)({
    width: '30px',
    display: 'flex',
    alignItems: 'center',
    img: {
        minWidth: '30px'
    }
});

export const ProductTitle = styled(Typography)({
    fontWeight: 500,
    fontSize: '14px',
    maxWidth: '320px',
    overflow: 'hidden',
    fontStyle: 'normal',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis'
});

export const SubTitle = styled(Typography)({
    display: 'flex',
    justifyContent: 'space-between',
    p: {
        padding: '0px',
        fontWeight: 400,
        maxWidth: '200px',
        fontSize: '12px',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        color: theme.palette.greyColor.dark
    }
});

export const ProductSubTitle = styled(Typography)({
    padding: '0px',
    fontWeight: 400,
    maxWidth: '200px',
    fontSize: '12px',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    color: theme.palette.greyColor.dark
});

export const SiblingContainer = styled(Box)({
    overflow: 'auto',
    maxHeight: '220px',
    '& > p': {
        fontSize: '12px',
        fontWeight: '500',
        paddingTop: '4px'
    },
});

export const ProductInfoBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'hide',
    }
)<
    {
        hide: boolean,
    }
>((
    {
        hide,
    }
) => ({
    flex: 1,
    width: '100%',
    display: hide ? 'none' : 'block'
}));

export const InvalidProductBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'hide',
    }
)<
    {
        hide: boolean,
    }
>((
    {
        theme,
        hide,
    }
) => ({
    flex: 1,
    color: theme.palette.error.main,
    display: hide ? 'flex' : 'none',
    p: {
        fontSize: '12px'
    }
}));

export const SiblingCard = styled(Box)({
    gap: '8px',
    padding: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
});

