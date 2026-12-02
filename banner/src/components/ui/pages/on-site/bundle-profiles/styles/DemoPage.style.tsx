import Image from 'next/image';
import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const Container = styled(Box)({
    overflow: 'hidden',
    position: 'relative',
});

export const TopSectionContainer = styled(Box)({
    minWidth: '100%',
    display: 'block',
    textAlign: 'center',
    overflow: 'hidden',
    position: 'relative',
    marginBottom: '40px',
    padding: '64px 64px 0 64px',
    backgroundColor: theme.palette.athos.custom07
});

export const TopImageContainer = styled(Box)({
    left: '50%',
    bottom: '-12px',
    maxWidth: '1196px',
    maxHeight: '298px',
    position: 'relative',
    transform: 'translateX(-50%)',
    img: {
        width: '100%',
        height: '100%'
    }
});

export const Title = styled(Box)({
    fontSize: '20px',
    margin: '0 auto',
    maxWidth: '568px',
    textAlign: 'center',
    'p:nth-of-type(1)': {
        fontSize: '40px',
        fontWeight: '600',
        lineHeight: 'normal',
        color: theme.palette.athos.custom03
    },
    'p:nth-of-type(2)': {
        fontSize: '40px',
        fontWeight: '600',
        lineHeight: 'normal',
        marginBottom: '10px',
        color: theme.palette.athos.main
    },
    'p:nth-of-type(3)': {
        fontSize: '20px',
        margin: '0 auto',
        textAlign: 'center',
        paddingBottom: '20px',
        color: theme.palette.athos.custom02
    }
});

export const MiddleSectionContainerLeft = styled(Box)({
    gap: '80px',
    display: 'flex',
    margin: '0 auto',
    maxWidth: '1300px',
    padding: '0 50px',
    alignItems: 'center',
    marginBottom: '96px',
    justifyContent: 'space-between',
    '& > div:nth-of-type(1)': {
        width: '50%',
        '& > div:nth-of-type(1)': {
            width: '100%',
            minWidth: 'auto',
            maxWidth: '420px',
        }
    },
    '& > div:nth-of-type(2)': {
        width: '710px',
        height: 'auto',
        img: {
            width: '100%',
            height: '100%'
        }
    },
});

export const MiddleSectionContainerRight = styled(Box)({
    gap: '80px',
    display: 'flex',
    margin: '0 auto',
    maxWidth: '1300px',
    padding: '0 50px',
    alignItems: 'center',
    marginBottom: '96px',
    justifyContent: 'space-between',
    '& > div:nth-of-type(1)': {
        width: '710px',
        height: 'auto',
        img: {
            width: '100%',
            height: '100%'
        }
    },
    '& > div:nth-of-type(2)': {
        width: '50%',
        '& > div:nth-of-type(1)': {
            width: '100%',
            minWidth: 'auto',
            maxWidth: '420px',
        }
    }
});

export const BottomSectionContainer = styled(Box)({
    gap: '50px',
    display: 'flex',
    padding: '0px 64px',
    marginBottom: '40px',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    '& > div:nth-of-type(1)': {
        p: {
            fontSize: '24px',
            color: theme.palette.athos.main
        }
    },
    '& > div:nth-of-type(2)': {
        width: '50%',
        p: {
            fontSize: '16px',
            color: theme.palette.athos.main
        }
    }
});

export const MiddleSectionImageContainer = styled(Box)({
    padding: '40px',
    borderRadius: '8px',
    background: theme.palette.athos.custom07,
    img: {
        width: '100%',
        height: '100%',
    },
    '@media(max-width: 1550px)': {
        padding: '20px'
    }
});

export const MiddleSectionTitle = styled(Typography)({
    fontSize: '32px',
    fontWeight: '500',
    lineHeight: 'normal',
    color: theme.palette.athos.main
});

export const MiddleSectionSubTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '150%',
    marginBlock: '24px',
    color: theme.palette.athos.main
});

export const Segment = styled(Box)({
    '& p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '150%',
        margin: '24px 0 10px 0',
        color: theme.palette.athos.main
    },
    '& p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '150%',
        margin: '10px 0 24px 0',
        color: theme.palette.athos.main
    }
});

export const MiddleSectionListItem = styled(Typography)({
    fontSize: '14px',
    fontWeight: '400',
    lineHeight: '150%',
    color: theme.palette.athos.main
});

export const FooterDisclaimer = styled(Box)({
    padding: '0 0 64px 64px',
    color: theme.palette.athos.custom02,
    p: {
        fontSize: '12px'
    }
});

export const TopBubbleComponent = styled(Image)({
    top: '15%',
    zIndex: -1,
    left: '-10%',
    flexShrink: 0,
    height: '997px',
    width: '1064px',
    position: 'absolute',
});

export const MiddleBubbleComponent = styled(Image)({
    top: '55%',
    zIndex: -1,
    right: '20%',
    flexShrink: 0,
    height: '997px',
    width: '1064px',
    position: 'absolute',
    transform: 'translate(50%, -50%)'
});

export const BottomBubbleComponent = styled(Image)({
    zIndex: -1,
    left: '-10%',
    flexShrink: 0,
    bottom: '-5%',
    width: '1064px',
    height: '997px',
    position: 'absolute'
});
