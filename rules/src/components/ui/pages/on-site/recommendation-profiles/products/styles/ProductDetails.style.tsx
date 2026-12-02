import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)({
    height: '100%',
    overflowY: 'auto',
    overflowX: 'hidden',
    padding: '4px 16px',
    borderLeft: `1px solid ${theme.palette.athos.custom07}`
});

export const Title = styled(Typography)({
    fontWeight: 500,
    fontSize: '14px',
    display: 'inline-block',
    color: theme.palette.primary.main
});

export const TitleSubTitleWrapper = styled(Box)({
    display: 'flex',
    marginTop: '12px',
    flexDirection: 'column',
    '&&': {
        gap: 0
    }
});

export const SubTitle = styled(Typography)({
    display: 'flex',
    fontWeight: 400,
    fontSize: '12px',
    color: theme.palette.athos.custom02
});

export const ProductDetailItem = styled(Typography)({
    fontSize: '12px',
    fontWeight: 400,
    marginTop: '8px',
    padding: '4px 8px',
    borderRadius: '4px',
    width: 'max-content',
    color: theme.palette.primary.main,
    background: 'rgba(33, 150, 243, 0.08)' //TODO: Color not available in palette
});

export const ProductInfo = styled(Box)({
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column'
});

export const ProductDetailsContainer = styled(Box)({
    gap: '20px',
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between'
});

export const ProductDetailsLeft = styled(Box)({
    display: 'flex',
    flexDirection: 'column'
});

export const ProductDetailsRight = styled(Box)({
    display: 'flex',
    flexDirection: 'column'
});

export const ProductDetail = styled(Box)({
    gap: '8px',
    display: 'flex',
    alignItems: 'center'
});

export const ProductDetailKey = styled(Typography)({
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '18px',
    color: theme.palette.athos.custom02
});

export const ProductDetailValue = styled(Typography)({
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '18px',
    color: theme.palette.primary.main
});

export const RecommendedTitle = styled(Box)({
    '& p:nth-of-type(1)': {
        fontWeight: 400,
        fontSize: '14px',
        lineHeight: '18px',
        color: theme.palette.athos.custom02
    },
    '& p:nth-of-type(2)': {
        fontWeight: 400,
        fontSize: '14px',
        lineHeight: '18px',
        color: theme.palette.primary.main
    }
});

export const CardMediaBox = styled(Box)({
    display: 'flex',
    paddingLeft: '16px',
    alignItems: 'center',
    flexShrink: 0,
    img: {
        width: '80px',
        height: '80px',
        paddingRight: '8px',
        objectFit: 'contain'
    }
});

export const ProductHeader = styled(Box)({
    gap: '16px',
    display: 'flex',
    marginBottom: '18px',
    alignItems: 'center',
    justifyContent: 'space-between',
    p: {
        margin: '10px 0 0 0'
    },
    button: {
        borderRadius: '4px',
        margin: '10px 10px 0 0',
        background: 'rgba(33, 150, 243, 0.08)', //TODO: Color not available in palette
        svg: {
            width: '20px',
            height: '20px'
        }
    }
});

export const ProductContent = styled(Box)({
    gap: '10px',
    minWidth: 0,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    paddingBottom: '12px',
    borderBottom: `1px solid ${theme.palette.athos.custom07}`
});

export const Categories = styled(Box)({
    marginTop: '12px',
    '& > div': {
        gap: '8px',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'flex-start'
    }
});

export const InfoBox = styled(Box)({
    padding: '16px',
    marginTop: '12px',
    background: theme.palette.deepPurple.accent1,
    '& p:nth-of-type(2), & p:nth-of-type(3)': {
        fontSize: '12px',
        marginTop: '10px',
        fontWeight: 400,
        color: theme.palette.athos.custom02
    }
});

export const ProductTitle = styled(Typography)({
    minWidth: 0,
    width: '100%',
    fontSize: '16px',
    fontWeight: '600',
    lineHeight: '24px',
    color: theme.palette.primary.main
});
