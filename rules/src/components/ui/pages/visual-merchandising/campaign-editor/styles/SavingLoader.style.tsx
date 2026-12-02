import theme from '@/components/theme';
import Backdrop from '@/components/ui/common/elements/feedback/Backdrop';
import { LinearProgress, linearProgressClasses, styled } from '@mui/material';

export const LoaderBackdrop = styled(Backdrop)({
    gap: '10px',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.60)',
    zIndex: theme.zIndex.drawer + 1,
    color: theme.palette.primary.contrastText,
    p: {
        fontSize: '14px',
        fontWeight: '400',
        color: theme.palette.greyColor.light3
    }
});

export const BorderLinearProgress = styled(LinearProgress)(() => ({
    height: 10,
    borderRadius: 5,
    [`&.${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    [`& .${linearProgressClasses.bar}`]: {
        borderRadius: 5,
        backgroundColor: '#80DEEA',
    },
}));
