import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import DialogCard from '@/components/ui/common/dialog-card/Index';
import { FormControl as MuiFormControl, styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiTabs from '@/components/ui/common/elements/navigation/Tabs/Index';

export const Tabs = styled(MuiTabs)({
    '& .MuiTabs-flexContainer': {
        padding: '0',
        justifyContent: 'space-between',
        '& button': {
            flex: 1,
            minWidth: '158px',
            marginBottom: '16px',
            '& :last-child': {
                marginRight: '0'
            }
        },
    },
});

export const Container = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    flexDirection: 'row',
    height: '240px'
});

export const Country = styled(Typography)(({ theme }) => ({
    fontWeight: 400,
    fontSize: '14px',
    lineHeight: '20px',

    color: theme.palette.greyColor.dark
}));

export const TitleSearch = styled(Box)(() => ({
    padding: '16px 0px 16px 0px',
}));

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        margin: '16px 0px 8px 0px',
        color: theme.palette.primary.main
    }
});

export const NoLocationContainer = styled(Box)({
    width: '100%'
});


export const Card = styled(DialogCard, {
    shouldForwardProp: (prop) => prop !== 'isBlocked'
})<
    {
        isBlocked: boolean
    }
>((
    {
        isBlocked
    }
) => (
    {
        cursor: isBlocked ? 'not-allowed' : 'pointer',
        ...isBlocked && {
            '&&&:hover': {
                backgroundColor: '#fff',
                border: '1px solid ' + theme.palette.athos.custom08,
                'span': {
                    color: theme.palette.greyColor.darkContrastText
                },
                'p > span': {
                    color: theme.palette.greyColor.dark
                }
            }
        }
    }
));
