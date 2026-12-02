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
};

export const StepContainer = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'completed' && prop !== 'running' && prop !== 'error' && prop !== 'waiting' && prop !== 'noDataSyncInfoAvailable'
    }
)<
    {

        completed: boolean,
        running: boolean,
        error: boolean,
        waiting: boolean,
        noDataSyncInfoAvailable: boolean
    }
>(
    (
        {
            completed,
            running,
            error,
            waiting,
            noDataSyncInfoAvailable
        }
    ) => {
        const resolveStatus = (completed: boolean, running: boolean, error: boolean, waiting: boolean) => {
            if (waiting) return 'waiting';
            if (running) return 'running';
            if (completed) return 'completed';
            if (error) return 'error';
            return 'waiting';
        };
        const { icon, circle } = statusColors[resolveStatus(completed, running, error, waiting)];

        return {
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            gap: '8px',
            'svg': {
                height: '59px',
                width: (noDataSyncInfoAvailable || waiting || error) ? '59px' : '103.334px',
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
        shouldForwardProp: (prop) => prop !== 'error'
    }
)<
    {
        error: boolean
    }
>((
    {
        error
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
            backgroundColor: error ? theme.palette.red.dark2 : theme.palette.athos.custom03,
        },
    };
});


