import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const ProgressWrapper = styled(Box)({
    gap: '8px',
    display: 'flex',
    paddingTop: '16px'
});

export const ProgressStep = styled(Box)<
    {
        clickable: boolean;
    }
>(
    (
        {
            clickable
        }
    ) => (
        {
            flex: 1,
            gap: '8px',
            display: 'flex',
            marginBottom: '16px',
            flexDirection: 'column',
            cursor: clickable ? 'pointer' : 'default'
        }
    )
);

export const ProgressBar = styled(Box)<
    {
        active: boolean;
        completed: boolean;
    }
>(
    (
        {
            active,
            completed
        }
    ) => (
        {
            height: '4px',
            borderRadius: '2px',
            backgroundColor: active
                ? theme.palette.athos.custom03   // current step — blue
                : completed
                    ? theme.palette.athos.main   // passed steps — #283E57 (Text-Primary)
                    : theme.palette.black.light, // not reached — rgba(0,0,0,0.38) (Action-Disabled)
        }
    )
);

export const ProgressLabel = styled(Typography)<
    {
        active: boolean;
    }
>(
    (
        {
            active
        }
    ) => (
        {
            fontWeight: 500,
            fontSize: '14px',
            marginLeft: '8px',
            color: active ? theme.palette.athos.custom03 : theme.palette.athos.custom02
        }
    )
);
