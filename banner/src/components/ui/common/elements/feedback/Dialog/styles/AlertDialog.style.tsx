import { styled } from '@mui/material';
import Button from '@/components/ui/common/elements/input/Button/Index';

export const ConfirmButton = styled(Button,
    {
        shouldForwardProp: (prop) => prop !== 'loading',
    }
)<
    {
        loading?: boolean;
    }
>((
    {
        loading
    }
) => (
    {
        ...(loading && {
            '& > span': {
                top: '50%',
                left: '50%',
                margin: '0',
                position: 'absolute',
                transform: 'translate(-50%, -50%)',
            },
            '& > div': {
                opacity: 0
            }
        })
    }
)
);
