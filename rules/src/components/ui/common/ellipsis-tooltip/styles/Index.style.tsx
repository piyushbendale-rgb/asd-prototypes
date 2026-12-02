import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'lineClamp'
    }
)<
    {
        lineClamp?: number

    }
>(
    (
        {
            lineClamp
        }
    ) => (
        {
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: lineClamp ? 'normal' : 'nowrap',
            ...(lineClamp && {
                display: '-webkit-box',
                wordBreak: 'break-word',
                WebkitLineClamp: lineClamp,
                WebkitBoxOrient: 'vertical'
            })
        }
    )
);
