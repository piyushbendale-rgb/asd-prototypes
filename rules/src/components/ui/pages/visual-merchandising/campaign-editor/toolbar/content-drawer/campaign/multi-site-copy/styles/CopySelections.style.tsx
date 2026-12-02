import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MuiButton from '@/components/ui/common/elements/input/Button/Index';

export const Container = styled(Box)(() => ({
    margin: '8px 32px',
    minHeight: 384,
}));

export const SectionTitle = styled(Typography)(() => ({
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: 500,
    lineHeight: '21px',
    color: '#283E57',
    marginBottom: 8,
    marginTop: 16,
}));

export const SelectionRow = styled(Box)(({ theme }) => ({
    display: 'flex',
    gap: 24, // spacing between boxes
    marginTop: 8,
    minHeight: '384px',
    [theme.breakpoints.down('md')]: {
        flexDirection: 'column', // stack on small screens
    },
}));

export const SelectionBox = styled(Box)(() => ({
    padding: '12px 16px',
    borderRadius: 4,
    border: '1px solid #D2DEEB',
    background: '#FFF',
    width: '100%'
}));

export const SelectionHeader = styled(Typography)(() => ({
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: 500,
    lineHeight: '21px',
    color: '#283E57',
}));

export const ActionBox = styled(Box)(() => ({
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 16,
}));

export const SubSection = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'shadow' && prop !== 'checked',
}
)<
    {
        shadow?: boolean,
        checked?: boolean
    }
>((
    {
        shadow = false,
        checked = false
    }
) => (
    {
        margin: '10px 0px',
        '& .MuiFormHelperText-root': {
            minHeight: 'auto'
        },
        ...(shadow ? (checked
            ? {
                borderRadius: '4px',
                background: 'rgba(33, 150, 243, 0.08)',
                border: `1px solid ${theme.palette.athos.custom03}`
            }
            : {
                borderRadius: '4px',
                background: theme.palette.primary.contrastText,
                border: `1px solid ${theme.palette.athos.custom07}`
            })
            : {}
        )
    }
));

export const FieldBox = styled(Box)({
    display: 'flex',
    borderRadius: '4px',
    alignSelf: 'stretch',
    alignItems: 'center',
    padding: '0 8px 0 4px',
});

export const FieldBoxLabel = styled(Typography)({
    display: 'flex',
    fontSize: '14px',
    fontWeight: 500,
    lineHeight: '150%',
    flexGrow: 1,
    color: theme.palette.athos.main
});

export const SelectButton = styled(MuiButton,
    {
        shouldForwardProp: (prop) => prop !== 'isSaving',
    }
)<
    {
        isSaving?: boolean;
    }
>((
    {
        isSaving
    }
) => (
    {
        ...(isSaving && {
            '& > span': {
                top: '50%',
                left: '50%',
                margin: '0',
                position: 'absolute',
                transform: 'translate(-50%, -50%)',
                svg: {
                    circle: {
                        stroke: theme.palette.athos.custom03
                    }
                }
            },
            '& > div': {
                opacity: 0
            }
        })
    }
)
);

