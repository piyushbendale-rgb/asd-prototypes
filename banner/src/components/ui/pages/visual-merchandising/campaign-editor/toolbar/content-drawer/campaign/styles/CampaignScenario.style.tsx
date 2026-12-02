import theme from '@/components/theme';
import { styled } from '@mui/material';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const ScenarioTitle = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'isConflict',
})<
    {
        isConflict?: boolean
    }
>(
    (
        {
            isConflict
        }
    ) => (
        {
            '&&&&&': {
                color: isConflict ? theme.palette.red.dark2 : theme.palette.athos.custom02,
            }
        }
    )
);
