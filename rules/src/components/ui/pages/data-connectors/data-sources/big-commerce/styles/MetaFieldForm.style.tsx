import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';

export const FieldBox = styled(Box)({
    display: 'flex',
    borderRadius: '4px',
    alignSelf: 'stretch',
    alignItems: 'center',
    padding: '0 8px 0 4px',
});

export const InputLabel = styled(Typography)({
    display: 'flex',
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '150%',
    marginBottom: '4px',
    alignItems: 'center',
});
