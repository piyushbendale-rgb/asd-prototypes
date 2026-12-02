import theme from '@/components/theme';
import { keyframes, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';

const fadeOut = keyframes`
  0% {
    opacity: 1;
  }
  100% {
    opacity: 1;
  }
`;

export const InfoButton = styled(Button)({
    p: {
        fontWeight: '700',
        color: theme.palette.athos.custom03
    }
});

export const CopiedTitle = styled(Typography)(({ }) => ({
    fontSize: '14px',
    fontWeight: '400',
    color: theme.palette.greyColor.dark2,
    animation: `${fadeOut} 3s forwards`,
}));

export const Row = styled(Box)({
    '&:nth-of-type(even)': {
        backgroundColor: theme.palette.deepPurple.accent1,
    },
    color: theme.palette.greyColor.dark2,
    'strong': {
        fontWeight: '400'
    },
    gap: '10px',
    height: '42px',
    display: 'flex',
    fontSize: '14px',
    padding: '8px 24px',
    justifyContent: 'space-between',
    [theme.breakpoints.down('tabmin')]: {
        height: '56px'
    },
    svg: {
        width: '18px',
        height: '18px',
        cursor: 'pointer',
        color: theme.palette.greyColor.dark2
    },
    span: {
        fontWeight: '600'
    }
});

export const GridContainer = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'numColumns',
    }
)<{
    numColumns: number;
}>(
    (
        {
            numColumns
        }
    ) => (
        {
            display: 'grid',
            maxWidth: '100%',
            padding: '16px 8px',
            gridAutoRows: 'auto', // Automatically adjust row height based on content
            gridTemplateColumns: `repeat(${numColumns}, 1fr)`,
        }
    )
);

export const Title = styled(Typography)({
    width: '100%',
    display: 'flex',
    fontSize: '20px',
    fontWeight: '600',
    lineHeight: '32px',
    alignItems: 'flex-start',
    color: theme.palette.greyColor.dark2,
});

export const Header = styled(Box)({
    display: 'flex',
    flexDirection: 'row',
    padding: '14px 24px',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: `1px solid ${theme.palette.athos.custom08}`,
    'svg': {
        cursor: 'pointer'
    },
    'div': {
        gap: '16px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        'svg': {
            width: '16px',
            height: '16px'
        }
    },
    button: {
        fontWeight: '700'
    }
});
