import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const ProductWrapper = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'dimmed'
    }
)<{
    dimmed?: boolean;
}>(
    (
        {
            dimmed
        }
    ) => (
        {
            width: '100%',
            opacity: dimmed ? 0.5 : 1,
            filter: dimmed ? 'grayscale(0.2)' : 'none',
            '.MuiPaper-root': {
                width: '100%',
                borderRadius: '8px 8px 0 0',
            },
            '.MuiCardContent-root': {
                width: '100%',
                flexBasis: '100%',
                '[data-id=product-card-wrapper]': {
                    display: 'flex',
                    overflow: 'hidden',
                    borderRadius: '8px 8px 0 0',
                    borderBottom: `1px solid ${theme.palette.athos.custom07}`,
                    '& > div:nth-of-type(1), & > div:nth-of-type(2)': {
                        width: '100%'
                    },
                    '& p:first-of-type': {
                        display: 'block',
                        fontWeight: 500,
                        whiteSpace: 'normal',
                        overflow: 'visible',
                        wordBreak: 'break-word',
                        color: theme.palette.athos.main,
                        '& span': {
                            whiteSpace: 'normal',
                            wordBreak: 'break-word',
                        },
                    },
                },
                '& .MuiTypography-root': {
                    overflow: 'hidden',
                    fontSize: '12px',
                    fontWeight: 400,
                    lineHeight: '150%',
                    fontStyle: 'normal',
                    whiteSpace: 'nowrap',
                    textOverflow: 'ellipsis',
                    color: theme.palette.athos.custom02,
                },
            }
        }
    )
);

export const ProductLabel = styled(Typography)({
    height: '20px',
    float: 'right',
    marginTop: '8px',
    maxWidth: '100%',
    fontSize: '12px',
    minWidth: '27px',
    fontWeight: '700',
    marginRight: '8px',
    lineHeight: '20px',
    padding: '0px 5px',
    textAlign: 'center',
    borderRadius: '4px',
    display: 'inline-block',
    color: theme.palette.greyColor.dark2,
    background: theme.palette.deepPurple.accent1
});

export const SkeletonWrapper = styled(Box)({
    width: '100%',
    padding: '8px',
    boxSizing: 'border-box',
    background: theme.palette.primary.contrastText
});

export const SkeletonBar = styled(Skeleton)({
    width: '100%',
    height: '18px',
    padding: '8px',
    transform: 'none',
    boxSizing: 'border-box',
    background: theme.palette.athos.custom08
});


export const ButtonContainer = styled(Typography)({
    width: '100%',
    display: 'flex',
    padding: '10px 0',
    boxSizing: 'border-box',
    justifyContent: 'center',
    borderRadius: '0 0 8px 8px',
    background: theme.palette.primary.contrastText,
    borderTop: `1px solid ${theme.palette.athos.custom07}`,
    button: {
        fontWeight: 400,
        fontSize: '14px',
        padding: '0 16px',
        lineHeight: '20px',
        textAlign: 'center',
        cursor: 'not-allowed',
        color: theme.palette.athos.custom03
    }
});
