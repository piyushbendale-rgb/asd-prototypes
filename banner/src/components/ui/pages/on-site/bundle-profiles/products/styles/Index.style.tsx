import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';

export const RecommendationContainer = styled(Box)({
    minHeight: 0,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#F7F8FB', //TODO: Color not available in palette
});

export const Container = styled(Box)({
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column'
});
