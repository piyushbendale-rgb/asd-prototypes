import { styled } from '@mui/material';
import MuiGrid from '@/components/ui/common/elements/layout/Grid';

export const Container = styled(MuiGrid)({
    width: '100%',
    '& .MuiTableContainer-root': {
        '& .MuiTableHead-root': {
            '& .MuiTableRow-root': {
                '& .MuiTableCell-root': {
                    visibility: 'visible',
                    display: 'block'
                },
                '& :nth-of-type(3), & :nth-of-type(4)': {
                    '& .Mui-TableHeadCell-Content-Wrapper': {
                        width: '100px'
                    }
                }
            },
        },
    },
});

export const Grid = styled(MuiGrid)({
    width: '100%',
    margin: 0
});
