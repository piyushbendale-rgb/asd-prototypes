import theme from '@/components/theme';
import { styled, Chip as MuiChip } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const MultiFieldContainer = styled(Box)({
    gap: '12px',
    display: 'flex',
    input: {
        backgroundColor: theme.palette.primary.contrastText
    },
    '& .MuiInputBase-root': {
        backgroundColor: theme.palette.primary.contrastText
    },
    '& .MuiFormControl-root': {
        marginTop: '12px',
        padding: 0
    }
});

export const StyledFormControl = styled(MuiFormControl)<
    {
        width: string;
    }
>(
    (
        {
            width
        }
    ) => (
        {
            width,
            padding: '0px',
            position: 'relative',
            '@media (max-height: 670px)': {
                padding: '24px 32px',
            },
            '& label': {
                fontSize: '14px',
                fontWeight: '500',
                lineHeight: '28px',
                marginBottom: '8px',
                color: theme.palette.athos.custom06
            },
        }
    )
);

export const ChipWrapper = styled(Box)({
    gap: '8px',
    display: 'flex',
    flexWrap: 'wrap',
    position: 'relative'
});

export const ButtonWrapper = styled(Box)({
    gap: '8px',
    display: 'flex',
    marginTop: '60px',
    justifyContent: 'flex-end'
});

export const Chip = styled(MuiChip)({
    fontSize: '12px',
    fontWeight: '500',
    padding: '2px 8px',
    borderRadius: '4px',
    height: '24px !important',
    background: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    svg: {
        fill: theme.palette.primary.contrastText
    }
});

export const ErrorButton = styled(Button)({
    paddingBlock: '17px',
    color: theme.palette.error.main,
    border: `1px solid ${theme.palette.error.main}`,
    '&:hover': {
        color: theme.palette.error.main,
        border: `1px solid ${theme.palette.error.main}`
    }
});
