import styled from '@emotion/styled';
import theme from '@/components/theme';
import TextField from '@mui/material/TextField';
import Box from '@/components/ui/common/elements/layout/Box';

export const StyledColorPickerBox = styled(Box)<
    {
        bgColor: string;
    }
>(
    (
        {
            bgColor
        }
    ) => (
        {
            width: '51px',
            height: '24px',
            borderRadius: '4px',
            backgroundColor: bgColor,
            border: `1px solid ${theme.palette.greyColor.dark3}`
        }
    )
);

export const StyledTextField = styled(TextField)({
    '& .MuiInputBase-root, & .MuiInputBase-input': {
        cursor: 'pointer'
    }
});
