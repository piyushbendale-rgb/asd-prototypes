import theme from '@/components/theme';
import { keyframes, styled } from '@mui/material';
import { CopySiteStatus } from '@/enums/copy-site-status';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiList from '@/components/ui/common/elements/data-display/List/Index';
import CommonDialog from '@/components/ui/common/elements/feedback/Dialog/Index';
import { CopySitePersonalizationStatus } from '@/enums/copy-site-personalization-status';
import MuiLinearProgress from '@/components/ui/common/elements/feedback/Progress/LinearProgress';

const fadeOut = keyframes`
0% {
opacity: 1;
}
100% {
opacity: 1;
}
`;

export const LinearProgress = styled(MuiLinearProgress)({
    height: '8px',
    borderRadius: '4px',
    marginBottom: '8px',
    background: '#D2DEEB', // TODO:Color not availaible in pallette
    '& span': {
        background: theme.palette.athos.custom03
    }
});

export const LinearProgressStatic = styled(MuiLinearProgress)({
    height: '8px',
    borderRadius: '4px',
    marginBottom: '8px',
    background: theme.palette.athos.custom03,
    '& span': {
        background: theme.palette.athos.custom03
    },
});

export const LinearProgressError = styled(MuiLinearProgress)({
    height: '8px',
    borderRadius: '4px',
    marginBottom: '8px',
    background: theme.palette.red.dark2,
    '& span': {
        background: theme.palette.red.dark2
    },
});

export const Container = styled(Box)({
    display: 'flex',
    padding: '50px',
    margin: '0 auto',
    maxWidth: '920px',
    minHeight: '400px',
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center'
});

export const ErrorContainer = styled(Box)({
    padding: '16px',
    margin: '24px 0',
    borderRadius: '4px',
    background: '#FFF3E0', // TODO:Color not availaible in pallette
    p: {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.main
    }
});

export const JobContainer = styled(Box)({
    display: 'flex',
    padding: '16px',
    borderRadius: '4px',
    justifyContent: 'space-between',
    border: `1px solid ${theme.palette.athos.custom08}`,
    '& > div': {
        '& > p:nth-of-type(1)': {
            fontSize: '12px',
            fontWeight: '500',
            lineHeight: '150%',
            color: theme.palette.athos.custom13
        },
        '& > p:nth-of-type(2)': {
            fontSize: '14px',
            fontWeight: '400',
            lineHeight: '20px',
            color: theme.palette.athos.custom02
        }
    }
});

export const InfoButton = styled(Button)({
    p: {
        fontWeight: '400',
        color: theme.palette.athos.custom03
    }
});

export const CopiedTitle = styled(Typography)({
    fontSize: '14px',
    fontWeight: '400',
    animation: `${fadeOut} 3s forwards`,
    color: theme.palette.greyColor.dark2
});

export const Dialog = styled(CommonDialog)({
    '& .MuiDialog-paper': {
        borderRadius: '0px',
        ': not(.MuiDialog-paperFullScreen)': {
            margin: '10px',
            width: '896px',
            height: 'auto',
            maxWidth: '896px',
            overflowX: 'hidden',
            maxHeight: 'calc(100% - 10px)'
        }
    },
    '& .MuiDialogTitle-root': {
        width: '896px',
        display: 'flex',
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '32px',
        padding: '24px 32px',
        alignItems: 'flex-start',
        color: theme.palette.primary.main,
        borderBottom: `1px solid ${theme.palette.athos.custom08}`
    },
    '& .MuiDialogContent-root': {
        padding: '0px'
    }
});

export const Section = styled(Box)({
    padding: '16px',
    margin: '0 24px',
    overflowX: 'auto',
    borderRadius: '4px',
    width: 'calc(100% - 48px)',
    border: `1px solid ${theme.palette.athos.custom08}`
});

export const JobForm = styled(Box)({
    '& > div': {
        display: 'block',
    },
    '& input': {
        width: '413px'
    }
});

export const TitleBox = styled(Box)({
    marginBottom: '8px',
    '& > p:nth-of-type(1)': {
        fontSize: '16px',
        fontWeight: '500',
        lineHeight: '28px',
        color: theme.palette.athos.main
    },
    '& > p:nth-of-type(2)': {
        fontSize: '12px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    }
});

export const OperationInfo = styled(Box)({
    maxWidth: '100%',
    textAlign: 'left',
    borderRadius: '4px',
    margin: '0 0 20px 0',
    border: `1px solid ${theme.palette.athos.custom08}`
});

export const StatusInfo = styled(Box)({
    padding: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    maxWidth: '100%',
    textAlign: 'left',
    borderRadius: '4px',
    alignItems: 'center',
    margin: '0 0 20px 0',
    justifyContent: 'space-between',
    border: `1px solid ${theme.palette.athos.custom08}`,
    '& > p:nth-of-type(1)': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '150%',
        color: theme.palette.athos.main
    },
    '& > p:nth-of-type(2)': {
        display: 'flex',
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '150%',
        alignItems: 'center'
    }
});

export const Title = styled(Box)({
    padding: '16px',
    fontSize: '14px',
    fontWeight: '500',
    lineHeight: '28px',
    color: theme.palette.athos.main,
    borderBottom: `1px solid ${theme.palette.athos.custom08}`
});

export const Content = styled(Box)({
    gap: '20px',
    padding: '16px',
    display: 'flex',
    flexWrap: 'wrap'
});

export const Item = styled(Box)({
    width: '31%',
    '& > p:nth-of-type(1)': {
        fontSize: '12px',
        fontWeight: '500',
        lineHeight: '150%',
        textTransform: 'uppercase',
        color: theme.palette.athos.custom13
    },
    '& > p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '150%'
    }
});

export const MigrationStepInfo = styled(Box)({
    padding: '16px',
    borderRadius: '4px',
    marginBottom: '16px',
    background: theme.palette.athos.custom07
});

export const InfoTitle = styled(Box)({
    fontSize: '14px',
    fontWeight: '500',
    textAlign: 'left',
    lineHeight: '28px',
    marginBottom: '16px',
    color: theme.palette.athos.main
});

export const ButtonWrapper = styled(Box)({
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between'
});

export const List = styled(MuiList)({
    fontSize: '14px',
    fontWeight: '400',
    marginLeft: '20px',
    lineHeight: '20px',
    listStyle: 'decimal',
    color: theme.palette.athos.main,
    li: {
        margin: '0',
        padding: '0',
        display: 'list-item',
        div: {
            margin: '0',
            span: {
                fontSize: '14px',
                fontWeight: '400',
                lineHeight: '20px',
                color: theme.palette.athos.main
            }
        }
    }
});

export const PersonalizationStatus = styled(Typography,
    {
        shouldForwardProp: (prop) => prop !== 'status',
    }
)<
    {
        status: string
    }
>((
    {
        status
    }
) => (
    {
        borderRadius: '4px',
        padding: '8px 16px',
        ...(status === CopySitePersonalizationStatus.COMPLETED
            ? {
                color: theme.palette.primary.contrastText,
                backgroundColor: theme.palette.green.dark3
            }
            : status === CopySitePersonalizationStatus.FAILED
                ? {
                    color: theme.palette.primary.contrastText,
                    backgroundColor: theme.palette.red.dark3
                }
                : {
                    color: theme.palette.primary.main,
                    backgroundColor: theme.palette.athos.custom08
                }),
        svg: {
            circle: {
                stroke: '#008DD4'
            }
        }
    }
));

export const CopyStatus = styled(Typography,
    {
        shouldForwardProp: (prop) => prop !== 'status',
    }
)<
    {
        status: string
    }
>((
    {
        status
    }
) => (
    {
        borderRadius: '4px',
        padding: '8px 16px',
        ...(status === CopySiteStatus.SUCCEEDED
            ? {
                color: theme.palette.primary.contrastText,
                backgroundColor: theme.palette.green.dark3
            }
            : status === CopySiteStatus.FAILED
                ? {
                    color: theme.palette.primary.contrastText,
                    backgroundColor: theme.palette.red.dark3
                }
                : {
                    color: theme.palette.primary.main,
                    backgroundColor: theme.palette.athos.custom08
                }),
        svg: {
            circle: {
                stroke: '#008DD4'
            }
        }
    }
));
