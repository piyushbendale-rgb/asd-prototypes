import theme from '@/components/theme';
import { styled, Box } from '@mui/material';
import MUiFormControlLabel from '@mui/material/FormControlLabel';

export const FormControlLabel = styled(MUiFormControlLabel)({
    gap: '8px',
    marginLeft: '0px',
    pointerEvents: 'none',
    '& > span:first-of-type': {
        pointerEvents: 'initial',
    },
    '& > span:nth-of-type(2)': {
        fontWeight: 400,
        fontSize: '14px',
        minWidth: '60px',
        marginLeft: '0px',
        color: theme.palette.athos.custom02,
    },
});

export const ProgressBox = styled(Box)({
    width: '100%',
    display: 'flex',
    justifyContent: 'center'
});
