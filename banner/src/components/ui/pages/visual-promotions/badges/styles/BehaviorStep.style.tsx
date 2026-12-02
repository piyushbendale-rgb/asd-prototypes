import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import MuiFormControl from '@/components/ui/common/elements/form/FormControl';

export const FormControl = styled(MuiFormControl)({
    width: '100%',
    position: 'relative',
    '& label': {
        fontSize: '14px',
        fontWeight: '500',
        lineHeight: '22px',
        marginBottom: '8px',
        color: theme.palette.athos.custom06,
    },
});

export const MultiFieldContainer = styled(Box)({
    gap: '24px',
    display: 'flex',
    alignItems: 'center',
    input: {
        backgroundColor: theme.palette.primary.contrastText
    },
    '& .MuiInputBase-root': {
        backgroundColor: theme.palette.primary.contrastText,
    },
});

export const BadgeStepDetailsContainer = styled(Box)({
    gap: '12px',
    display: 'flex',
    padding: '16px 32px',
    flexDirection: 'column',
    p: {
        fontSize: '14px',
        color: theme.palette.greyColor.dark
    }
});

export const ConditionContainer = styled(Box)({
    gap: '12px',
    padding: '16px',
    display: 'flex',
    borderRadius: '8px',
    marginInline: '32px',
    marginBottom: '10px',
    flexDirection: 'column',
    backgroundColor: '#F7F8FB',
    border: `1px solid ${theme.palette.greyColor.light2}`,
});

export const AndOrButton = styled(Box)<
    {
        isSelected: boolean;
    }
>(
    (
        {
            isSelected
        }
    ) => (
        {
            padding: '8px',
            display: 'flex',
            cursor: 'pointer',
            borderRadius: '4px',
            alignItems: 'center',
            backgroundColor: isSelected ? theme.palette.athos.custom03 : 'transparent',
            color: isSelected ? theme.palette.primary.contrastText : theme.palette.greyColor.dark
        }
    )
);

export const AndOrContainer = styled(Box)({
    gap: '8px',
    padding: '8px',
    display: 'flex',
    borderRadius: '4px',
    width: 'fit-content',
    backgroundColor: '#E1E2E8',
    border: `1px solid ${theme.palette.greyColor.light2}`,
});

export const ConditionFormControl = styled(MuiFormControl)<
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
                lineHeight: '22px',
                marginBottom: '8px',
                color: theme.palette.athos.custom06
            },
        }
    )
);
