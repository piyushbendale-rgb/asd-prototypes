import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';

export const SkeletonContainer = styled(Box)({
    width: '100%',
    height: '100%',
    display: 'flex',
    padding: '16px 24px',
    alignItems: 'flex-end',
    flexDirection: 'column',
    minHeight: 'calc(100vh - 176px)',
    background: 'linear-gradient(180deg, #F8F9FF 0%,  #D2DEEB 100%)', //TODO: Not available in pallete
    '& > div:nth-of-type(2)': {
        '& > span': {
            minHeight: '171px'
        }
    },
    '& > div:nth-of-type(3)': {
        '& > span': {
            minHeight: '398px'
        }
    }
});

export const SkeletonButton = styled(Skeleton)({
    height: '47px',
    marginLeft: 'auto',
    borderRadius: '4px',
});

export const SkeletonBox = styled(Box)({
    gap: '16px',
    width: '100%',
    display: 'flex',
    marginTop: '16px',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    '& > span': {
        marginLeft: '0',
        minHeight: '91px',
        borderRadius: '8px',
        background: theme.palette.primary.contrastText
    }
});

