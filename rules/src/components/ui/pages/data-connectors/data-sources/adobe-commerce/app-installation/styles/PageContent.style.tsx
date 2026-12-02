import Image from 'next/image';
import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';

export const TopBubbleComponent = styled(Image)({
    top: '-50%',
    zIndex: -1,
    left: '-10%',
    flexShrink: 0,
    height: '997px',
    width: '1064px',
    position: 'absolute',
});

export const BottomBubbleComponent = styled(Image)({
    bottom: '-100%',
    zIndex: -1,
    right: '20%',
    flexShrink: 0,
    height: '997px',
    width: '1064px',
    position: 'absolute',
    transform: 'translate(50%, -50%)',
});

export const Container = styled(Box)({
    overflow: 'hidden',
    position: 'relative',
    height: '100vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: `linear-gradient(180deg, ${theme.palette.primary.contrastText}) 0%, ${theme.palette.athos.custom07} 100%)`,
    ' > div > div': {
        zIndex: 2,
        position: 'relative'
    },
});

export const AthosLogoComponent = styled(Image)({
    marginBottom: '24px'
});

export const Loading = styled(Box)({
    fontSize: '16px',
    fontWeight: 500,
    lineHeight: '24px',
    textAlign: 'center',
    marginBottom: '10px',
    color: theme.palette.athos.custom02
});

