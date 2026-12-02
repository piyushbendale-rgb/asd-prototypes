import { styled } from '@mui/material';
import theme from '@/components/theme';
import Box from '@/components/ui/common/elements/layout/Box';
import Chip from '@/components/ui/common/elements/data-display/Chip';

export const Container = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'selectionBlocked'
    }
)<
    {
        selectionBlocked?: boolean;
    }
>(
    (
        {
            selectionBlocked
        }
    ) => (
        {
            top: 0,
            gap: '16px',
            zIndex: 1200,
            width: '100%',
            display: 'flex',
            position: 'sticky',
            padding: '18px 24px',
            alignItems: 'center',
            backgroundColor: selectionBlocked ? '#FFF8E1' : theme.palette.blue.dark3 //TODO: Color not in palette
        })
);

export const StepIndicators = styled(Box)({
    gap: '4px',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center'
});

export const Divider = styled(Box)({
    width: '1px',
    flexShrink: 0,
    height: '20px',
    backgroundColor: 'rgba(255, 255, 255, 0.3)', //TODO: Color not in palette
});

export const MessageBox = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'selectionBlocked'
    }
)<
    {
        selectionBlocked?: boolean;
    }
>(
    (
        {
            selectionBlocked
        }
    ) => (
        {
            flex: 1,
            gap: '8px',
            display: 'flex',
            alignItems: 'center',
            svg: {
                width: '16px',
                height: '16px',
                marginRight: '8px',
                color: selectionBlocked ? '#663C00' : theme.palette.primary.contrastText, //TODO: Color not in palette
                ...(selectionBlocked && {
                    padding: '8px',
                    color: '#FFF8E1', //TODO: Color not in palette
                    borderRadius: '50%',
                    boxSizing: 'content-box',
                    backgroundColor: '#663C00', //TODO: Color not in palette
                }),
            },
            p: {
                fontSize: '14px',
                color: selectionBlocked ? '#663C00' : theme.palette.primary.contrastText
            }
        })
);

export const ActionsButton = styled(Box,
    {
        shouldForwardProp: (prop) => prop !== 'selectionBlocked' && prop !== 'isCompleted'
    }
)<
    {
        isCompleted: boolean;
        selectionBlocked: boolean;
    }>(
        (
            {
                isCompleted,
                selectionBlocked
            }
        ) => ({
            gap: '8px',
            flexShrink: 0,
            display: 'flex',
            '& button:first-of-type': {
                color: selectionBlocked ? '#663C00' : theme.palette.primary.contrastText,
                borderColor: selectionBlocked ? '#663C00' : theme.palette.primary.contrastText,
            },
            ...(isCompleted && !selectionBlocked && {
                '& button:last-of-type': {
                    color: theme.palette.greyColor.darkContrastText,
                    borderColor: theme.palette.primary.contrastText,
                    backgroundColor: theme.palette.primary.contrastText,
                },
            }),
        }));

export const StepDivider = styled('span')({
    margin: '0 2px',
    fontSize: '0.75rem',
    color: 'rgba(255, 255, 255, 0.5)'
});

export const StepChip = styled(Chip,
    {
        shouldForwardProp: (prop) => prop !== 'selectionBlocked' && prop !== 'isActive'
    }
)<
    {
        isActive: boolean;
        selectionBlocked: boolean;
    }
>(
    (
        {
            isActive,
            selectionBlocked,
        }
    ) => (
        {
            backgroundColor: selectionBlocked
                ? isActive
                    ? '#FFECB3'
                    : theme.palette.primary.contrastText
                : isActive
                    ? theme.palette.primary.contrastText
                    : 'rgba(255,255,255,0.15)',
            color: selectionBlocked
                ? isActive
                    ? '#FF8F00'
                    : '#663C00'
                : isActive
                    ? '#1565c0'
                    : 'rgba(255,255,255,0.85)',
            height: '24px',
            fontSize: '12px',
            borderRadius: '16px',
            fontWeight: isActive ? 600 : 400
        }
    )
);

export const DataChip = styled(Chip)({
    fontSize: '12px',
    marginLeft: '8px',
    borderRadius: '24px',
    color: theme.palette.primary.contrastText,
    backgroundColor: theme.palette.blue.dark4
});
