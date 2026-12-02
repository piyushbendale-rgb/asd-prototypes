import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    borderRadius: 12,
    margin: '0 auto',
    maxWidth: '1980px',
    marginTop: '12px',
    padding: '0 24px',
    background: 'linear-gradient(253deg, #F2F3FB -54.54%, #F2FBF8 202.64%)' //TODO: not in palette
});

export const Content = styled(Box)({
    gap: '40px',
    display: 'flex',
    padding: '100px 0',
    flexDirection: 'row',
    justifyContent: 'center'
});

export const LeftContent = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    '& > :first-of-type': {
        display: 'flex',
        minHeight: '206px',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        '& > p:first-of-type': {
            fontWeight: 500,
            fontSize: '20px',
            maxWidth: '268px',
            lineHeight: '120%',
            color: theme.palette.primary.main
        },
        '& > p:nth-of-type(2)': {
            fontWeight: 400,
            fontSize: '12px',
            padding: '16px 0',
            maxWidth: '270px',
            lineHeight: '150%',
            color: theme.palette.athos.custom02
        },
        '& > button': {
            fontWeight: 400,
            fontSize: '14px',
            borderRadius: '8px',
            background: theme.palette.primary.main,
            color: theme.palette.primary.contrastText
        }
    },
}));

export const RightContent = styled(Box)({
    padding: '20px 0',
    'img': {
        width: '433px',
        height: 'auto'
    }
});
