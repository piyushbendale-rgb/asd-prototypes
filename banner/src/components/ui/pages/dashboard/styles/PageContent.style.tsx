import { styled } from '@mui/material/styles';
import Box from '@/components/ui/common/elements/layout/Box';

export const Container = styled(Box)({
    width: '100%',
    height: '100%',
    padding: '16px 24px',
    minHeight: 'calc(100vh - 176px)',
    background: 'linear-gradient(180deg, #F8F9FF 0%,  #D2DEEB 100%)', //TODO: Not available in pallete
});

export const DateButton = styled(Box)({
    width: '100%',
    height: '100%',
    display: 'flex',
    padding: '0 0 16px 0',
    justifyContent: 'flex-end'
});

export const CardContainer = styled(Box)({
    gap: '16px',
    display: 'flex',
    flexWrap: 'wrap',
    marginTop: '16px',
    maxWidth: '1980px',
    alignItems: 'start',
    margin: '16px auto 0',
    justifyContent: 'space-between',
    '& > div': {
        width: 'calc(50% - 8px)',
        '@media(max-width: 1145px)': {
            width: '100%',
        },
    }
});
