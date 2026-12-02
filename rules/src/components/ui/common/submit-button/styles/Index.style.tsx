import { styled } from '@mui/material';
import theme from '@/components/theme';
import MuiButton from '@/components/ui/common/elements/input/Button/Index';

export const Button = styled(MuiButton,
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
