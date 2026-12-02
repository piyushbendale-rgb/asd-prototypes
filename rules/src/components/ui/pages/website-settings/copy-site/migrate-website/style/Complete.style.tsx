import theme from '@/components/theme';
import { keyframes, styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiList from '@/components/ui/common/elements/data-display/List/Index';

const fadeOut = keyframes`
  0% {
    opacity: 1;
  }
  100% {
    opacity: 1;
  }
`;

export const Container = styled(Box)({
    display: 'flex',
    margin: '0 auto',
    maxWidth: '526px',
    minHeight: '526px',
    padding: '0 20px',
    alignItems: 'center',
    '& > div:nth-of-type(1)': {
        textAlign: 'center'
    },
});

export const IconWrapper = styled(Box)({
    width: '50px',
    height: '50px',
    display: 'flex',
    margin: '0 auto',
    alignItems: 'center',
    borderRadius: '100px',
    justifyContent: 'center',
    border: `3px solid ${theme.palette.athos.custom03}`,
    svg: {
        fill: theme.palette.athos.custom03
    }
});

export const TitleBox = styled(Box)({
    marginBottom: '8px',
    '& > p:nth-of-type(1)': {
        fontSize: '20px',
        fontWeight: '500',
        lineHeight: '40px',
        color: theme.palette.athos.main
    },
    '& > p:nth-of-type(2)': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '20px',
        color: theme.palette.athos.custom02
    }
});

export const JobContainer = styled(Box)({
    display: 'flex',
    padding: '16px',
    margin: '0 auto',
    maxWidth: '420px',
    borderRadius: '4px',
    justifyContent: 'space-between',
    border: `1px solid ${theme.palette.athos.custom08}`,
    '& > div': {
        textAlign: 'left',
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
    color: theme.palette.greyColor.dark2,
    animation: `${fadeOut} 3s forwards`
});

export const ButtonWrapper = styled(Box)({
    gap: '16px',
    display: 'flex',
    margin: '16px 0',
    alignItems: 'center',
    justifyContent: 'center'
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
