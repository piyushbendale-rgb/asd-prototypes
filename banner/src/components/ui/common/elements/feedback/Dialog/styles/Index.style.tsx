import theme from '@/components/theme';
import { styled, Box, DialogTitle as MuiDialogTitle } from '@mui/material';

export const DialogTitleContainer = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    '& button': {
        top: 24,
        right: 28,
        width: '32px',
        height: '32px',
        position: 'absolute',
        color: theme.palette.greyColor.dark,
        svg: {
            fill: theme.palette.athos.custom02
        }
    }
});

export const DialogTitle = styled(MuiDialogTitle,
    {
        shouldForwardProp: (prop) => prop !== 'titleContent',
    }
)<
    {
        titleContent?: boolean;
    }
>(
    (
        {
            titleContent
        }
    ) => (
        {
            display: 'flex',
            flexDirection: 'column',
            ...(titleContent && {
                '&&&': {
                    fontSize: '16px',
                    padding: '10px 20px',
                },
            }),
        }
    )
);

export const TopRightActionsContainer = styled(Box)({
    right: 48,
    gap: '10px',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    position: 'absolute'
});
