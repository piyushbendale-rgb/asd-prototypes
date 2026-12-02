import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiSkeleton from '@/components/ui/common/elements/feedback/Skeleton';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiIconButton from '@/components/ui/common/elements/input/Button/IconButton';

export const AddFilterBox = styled(Box)({
    button: {
        color: theme.palette.athos.custom03
    }
});

export const Wrapper = styled(Box)({
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
    '& > div:nth-of-type(1)': {
        width: '20%'
    },
    '& > div:nth-of-type(2)': {
        width: '80%'
    },
    'button': {
        marginTop: '36px'
    }
});

export const DialogContainerBox = styled(Box)({
    minHeight: '500px',
    padding: '24px 32px 24px 32px',
    '@media(max-height: 810px)': {
        minHeight: 'auto',
    },
    '& > :first-of-type': {
        maxHeight: '560px',
        overflow: 'auto',
        '@media(max-height: 810px)': {
            maxHeight: '460px',
        },
        '@media(max-height: 715px)': {
            maxHeight: '360px',
        },
        '@media(max-height: 610px)': {
            maxHeight: '260px',
        },
        '@media(max-height: 510px)': {
            maxHeight: '160px',
        }
    },
    '& > :nth-of-type(2)': {
        padding: '0 32px'
    }
});

export const NewFieldBox = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    '& > p:first-of-type': {
        fontSize: '16px',
        fontWeight: '700',
        marginRight: '18px',
        marginBottom: '36px',
        color: theme.palette.greyColor.dark4,
    },
    '& > button:first-of-type': {
        marginBottom: '36px'
    }
});


export const IconButton = styled(MuiIconButton)({
    svg: {
        width: '16px',
        height: '16px',
        fill: theme.palette.red.dark2
    }
});

export const TypoAnd = styled(Typography)({
    padding: '4px 8px',
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '22px',
    borderRadius: '4px',
    marginBottom: '10px',
    width: 'max-content',
    whiteSpace: 'normal',
    textTransform: 'uppercase',
    color: theme.palette.primary.main,
    background: theme.palette.athos.custom08,
});

export const And = styled(Typography)({
    padding: '4px 8px',
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '22px',
    borderRadius: '4px',
    marginBottom: '20px',
    marginTop: '10px',
    width: 'max-content',
    whiteSpace: 'normal',
    textTransform: 'uppercase',
    color: theme.palette.primary.main,
    background: theme.palette.athos.custom08,
});

export const NoDataContainer = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isError'
})<
    {
        isError?: boolean
    }
>(
    (
        {
            isError,
        }
    ) => (
        {
            '> p': {
                fontSize: '12px',
                color: theme.palette.dev.custom03,
                marginTop: '8px',
                minHeight: '20px'
            },
            '> div': {
                border: isError
                    ? '1px solid ' + theme.palette.dev.custom03
                    : 'none',
            }
        }
    )
);

export const Skeleton = styled(MuiSkeleton)({
    height: '40px',
    width: '100%',
    marginBottom: '28px',
    borderRadius: '4px'
});

export const ConflictMessage = styled(Box)({
    backgroundColor: '#F8F9FF',
    display: 'flex',
    padding: '12px 22px',
    alignItems: 'flex-start',
    gap: '8px',
    marginBottom: '16px',
    alignSelf: 'stretch',
    fontSize: '12px',
    fontWeight: '400'
});

export const ConflictWarningMessage = styled(Box)({
    backgroundColor: '#FFF4E5',
    display: 'flex',
    padding: ' 12px 22px',
    alignItems: 'flex-start',
    gap: '8px',
    alignSelf: 'stretch',
    marginTop: '8px',
    fontSize: '12px',
    fontWeight: '400'
});
