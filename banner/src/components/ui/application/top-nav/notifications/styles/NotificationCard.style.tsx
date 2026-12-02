import styled from '@emotion/styled';
import theme from '@/components/theme';
import { NotificationType } from '@/enums/NotificationType';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';

const colors = {
    [NotificationType.INFO]: theme.palette.athos.custom08,
    [NotificationType.SUCCESS]: '#eaf6ee', //TODO: Color is not in palette
    [NotificationType.WARNING]: '#fff7e6', //TODO: Color is not in palette
    [NotificationType.ERROR]: '#fdecec', //TODO: Color is not in palette
};

export const Card = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'CardType' && prop !== 'isDismissed',
    }
)<
    {
        CardType: NotificationType,
        isDismissed: boolean,
    }
>((
    {
        CardType,
        isDismissed,
    }
) => (
    {
        margin: 0,
        padding: '16px',
        minHeight: '72px',
        boxSizing: 'border-box',
        justifyContent: 'center',
        background: isDismissed ? theme.palette.primary.contrastText : colors[CardType],
        borderBottom: '1px solid #e5e5e5', //TODO: Color is not in palette
        '&& p:nth-of-type(1)': {
            color: isDismissed ? theme.palette.athos.custom13 : theme.palette.athos.main,
            svg: {
                width: '16px',
                height: '16px'
            }
        },
        '&& p:nth-of-type(2)': {
            color: isDismissed ? theme.palette.athos.custom13 : theme.palette.athos.main,
        }
    }
));

export const Title = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    paddingBottom: '8px',
    justifyContent: 'space-between',
    '& p:nth-of-type(1)': {
        gap: '8px',
        display: 'flex',
        fontWeight: 500,
        fontSize: '14px',
        lineHeight: '22px',
        alignItems: 'center',
        color: theme.palette.athos.main,
        svg: {
            width: '18px',
            height: '18px'
        }
    },
    '& p:nth-of-type(2)': {
        fontWeight: 400,
        fontSize: '12px',
        lineHeight: '22px',
        color: theme.palette.athos.custom02
    }
});

export const SubTitle = styled(Typography)({
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '18px',
    whiteSpace: 'break-spaces',
    backgroundColor: 'transparent',
    color: theme.palette.athos.custom02
});

export const ReadButton = styled(Button)({
    height: 'auto',
    fontWeight: 400,
    fontSize: '12px',
    padding: '12px 0 0',
    lineHeight: '18px',
    color: theme.palette.athos.custom03,
    '&:hover': {
        backgroundColor: 'transparent'
    }
});
