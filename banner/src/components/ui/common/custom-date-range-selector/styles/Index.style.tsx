import styled from '@emotion/styled';
import theme from '@/components/theme';
import { Menu, ToggleButtonGroup } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';

export const DropDownButton = styled(Button)({
    height: '30px',
    minWidth: '120px',
});

export const UpdateButton = styled(Button)({
    width: '120px',
    display: 'block',
    lineHeight: '18px'
});

export const DateMenu = styled(Menu)({
    '& .MuiPaper-root': {
        padding: '10px',
        borderRadius: '10px',
        border: `1px solid ${theme.palette.athos.custom08}`,
    },
});

export const Container = styled(Box)({
    gap: '10px',
    display: 'flex',
    marginBottom: '10px',
    '& > div': {
        width: '200px',
        '& .MuiButtonBase-root': {
            margin: '0'
        }
    }
});

export const DateToggleButtonGroup = styled(ToggleButtonGroup)({
    height: '30px',
    width: '400px',
    border: 'none',
    gap: '10px',
    '& button': {
        padding: '8px',
        textTransform: 'lowercase',
        borderRadius: '10px !important',
        background: theme.palette.deepPurple.accent1,
        border: `1px solid ${theme.palette.athos.custom08} !important`,
        '&:hover, &.Mui-selected': {
            background: theme.palette.athos.custom03,
            color: theme.palette.primary.contrastText,
            '&:hover': {
                background: theme.palette.athos.custom03,
                color: theme.palette.primary.contrastText,
            }
        }
    },
});
