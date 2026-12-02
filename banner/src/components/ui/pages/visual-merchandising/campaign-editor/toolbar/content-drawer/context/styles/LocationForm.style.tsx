import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiCard from '@/components/ui/common/elements/surface/Card';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiTabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import CommonTabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { CardHeader as MuiHeader, styled, FormControl as MuiFormControl } from '@mui/material';

export const Tabs = styled(MuiTabs)(() => ({
    padding: '0px 32px 0px 32px',
    '& .MuiTabs-flexContainer': {
        padding: 0,
        marginBottom: '16px',
        justifyContent: 'start'
    },
    '& .MuiTab-root': {
        flex: 1,
        marginTop: '16px',
        minWidth: '158px',
        marginBottom: '16px'
    },
    '&& button': {
        marginBottom: '0px'
    },
    marginBottom: '8px',
}));

export const TabPanel = styled(CommonTabPanel)(() => ({
    overflowY: 'auto',
    maxHeight: '300px',
}));

export const TabsParent = styled(Box)(() => ({
    height: '240px',
    marginTop: '16px',
    overflowY: 'scroll',
    padding: '0px 32px 15px 32px',
}));

export const CardsContainer = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    flexDirection: 'row',
});

export const Card = styled(MuiCard, {
    shouldForwardProp: (prop) => prop !== 'isSelected' && prop !== 'isBlocked'
})<
    {
        isSelected: boolean,
        isBlocked: boolean
    }
>((
    {
        theme,
        isSelected,
        isBlocked
    }
) => (
    {
        width: '32%',
        cursor: isBlocked ? 'not-allowed' : 'pointer',
        backgroundColor: isSelected ? '#eef7fe' : 'inherit',
        border: `1px solid ${isSelected ? theme.palette.athos.custom03 : '#D2DEEB'}`,
        '& .MuiCardContent-root': {
            padding: '8px 16px'
        },
        '& .MuiCardContent-root:last-child': {
            paddingBottom: '8px'
        }
    }
));

export const CardHeader = styled(MuiHeader, {
    shouldForwardProp: (prop) => prop !== 'isSelected'
})<
    {
        isSelected: boolean
    }
>((
    {
        theme,
        isSelected
    }
) => ({
    padding: '0px',
    '& > :first-of-type': {
        '& > :first-of-type': {
            fontSize: '14px',
            fontWeight: 600,
            lineHeight: '28px',
            color: isSelected ? theme.palette.athos.custom03 : theme.palette.primary.main
        },
    }
}));

export const CardSubtitle = styled(Typography)(({ theme }) => ({
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '20px',
    color: theme.palette.athos.custom02
}));

export const TitleSearch = styled(Box)(() => ({
    padding: '0px 32px 0px 32px',
}));

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '400',
        lineHeight: '22px',
        margin: '16px 0px 8px 0px',
        color: theme.palette.primary.main
    }
});

export const NoLocationContainer = styled(Box)({
    width: '100%'
});
