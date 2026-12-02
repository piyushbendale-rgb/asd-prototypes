import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiCard from '@/components/ui/common/elements/surface/Card';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Card = styled(MuiCard)({
    padding: '8px',
    width: '100%',
    display: 'flex',
    borderBottom: `1px solid ${theme.palette.greyColor.light2}`,
    '& .MuiCardContent-root': {
        width: '100%'
    }
});

export const CardMediaBox = styled(Box)({
    display: 'flex',
    marginTop: '9px',
    alignItems: 'flex-start'
});

export const Container = styled(Box)({
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'flex-start',
});

export const TitleWrapper = styled(Box)({
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
});

export const CardAction = styled(Box)({
    zIndex: 1,
    padding: 0,
    width: '100%',
    height: '28px',
    position: 'absolute',
    alignSelf: 'flex-start',
    backgroundColor: 'transparent'
});

export const ProductTitle = styled(Typography)({
    fontWeight: 500,
    fontSize: '14px',
    overflow: 'hidden',
    lineHeight: '28px',
    fontStyle: 'normal',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    color: theme.palette.primary.main
});

export const ProductTopLabel = styled(Typography)({
    padding: '0px',
    fontWeight: 500,
    fontSize: '12px',
    lineHeight: '18px',
    overflow: 'hidden',
    fontStyle: 'normal',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    textTransform: 'uppercase',
    color: theme.palette.greyColor.main
});

export const ProductSubTitle = styled(Typography)({
    padding: '0px',
    fontWeight: 600,
    fontSize: '14px',
    overflow: 'hidden',
    lineHeight: '22px',
    fontStyle: 'normal',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    color: theme.palette.greyColor.dark
});

export const TitleContainer = styled(Box)({
    flexGrow: 1,
    minWidth: 0,
    marginRight: '10px'
});
