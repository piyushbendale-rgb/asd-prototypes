import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import { LinearProgress, linearProgressClasses, styled } from '@mui/material';

const statusColors = {
    completed: {
        icon: theme.palette.athos.custom03,
        circle: theme.palette.athos.custom03,
    },
    running: {
        icon: theme.palette.athos.custom03,
        circle: '#D2DEEB',
    },
    error: {
        icon: theme.palette.red.dark2,
        circle: '#D2DEEB',
    },
    waiting: {
        icon: '#D2DEEB',
        circle: '#D2DEEB',
    },
    paused: {
        icon: '#D2DEEB',
        circle: '#D2DEEB',
    }
};

export const StepContainer = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'completed' && prop !== 'running' && prop !== 'error' && prop !== 'waiting' && prop !== 'paused'
    }
)<
    {

        completed: boolean,
        running: boolean,
        error: boolean,
        waiting: boolean,
        paused: boolean,
    }
>(
    (
        {
            completed,
            running,
            error,
            waiting,
            paused
        }
    ) => {
        const resolveStatus = (completed: boolean, running: boolean, error: boolean, waiting: boolean, paused: boolean) => {
            if (paused) return 'paused';
            if (waiting) return 'waiting';
            if (running) return 'running';
            if (completed) return 'completed';
            if (error) return 'error';
            return 'waiting';
        };

        const { icon, circle } = statusColors[resolveStatus(completed, running, error, waiting, paused)];

        return {
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            gap: '8px',
            'svg': {
                height: '59px',
                width: '59px',
                color: icon
            },
            'p': {
                display: 'flex',
                justifyContent: 'space-between',
                width: '94%'
            },
            'p:first-of-type': {
                fontWeight: '500',
                fontSize: '14px',
                lineHeight: '21px',
                color: theme.palette.primary.main
            },
            'p:last-of-type': {
                width: '100%',
                fontWeight: '400',
                fontSize: '12px',
                lineHeight: '18px',
                color: '#5A6A73'
            },
            'div:last-of-type': {
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '15.5px',
                '> span': {
                    width: '100%',
                },
                'svg': {
                    height: '10px',
                    width: '10px',
                    color: circle
                }
            }
        };
    });

export const ProgressLinearProgress = styled(LinearProgress,
    {
        shouldForwardProp: (prop) => prop !== 'error' && prop !== 'paused'
    }
)<
    {
        error: boolean,
        paused: boolean
    }
>((
    {
        error,
        paused
    }
) => {
    return {
        height: 10,
        borderRadius: 8,
        [`&.${linearProgressClasses.colorPrimary}`]: {
            backgroundColor: '#D2DEEB', //TODO: Not available in palette

        },
        [`& .${linearProgressClasses.bar}`]: {
            borderRadius: 5,
            backgroundColor: error ? theme.palette.red.dark2 : paused ? theme.palette.orange.main : theme.palette.athos.custom03,
        },
    };
});


