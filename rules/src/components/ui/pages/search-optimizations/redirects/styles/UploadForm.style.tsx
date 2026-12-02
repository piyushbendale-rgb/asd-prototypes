import theme from '@/components/theme';
import { styled } from '@mui/material';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import List from '@/components/ui/common/elements/data-display/List/Index';

export const ChooseFileBox = styled(Box)({
    padding: '24px',
    '& > :first-of-type': {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        '& > p:nth-of-type(1)': {
            maxWidth: '200px',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            color: theme.palette.athos.custom02,
        }
    }
});

export const CSVFormatBox = styled(Box)({
    padding: '0 24px',
    '& > :first-of-type': {
        display: 'flex',
        padding: '16px',
        alignItems: 'baseline',
        flexDirection: 'column',
        backgroundColor: theme.palette.deepPurple.accent1,
        '& pre': {
            width: '100%',
            padding: '16px',
            display: 'flex',
            fontSize: '16px',
            marginTop: '8px',
            fontWeight: '400',
            lineHeight: '24px',
            flexDirection: 'column',
            color: theme.palette.athos.custom10,
            background: theme.palette.athos.custom09,
        }
    },
    button: {
        color: theme.palette.athos.custom03
    }
});

export const FileFormatList = styled(List)({
    padding: '0px',
    fontSize: '16px',
    '& > :first-of-type': {
        fontWeight: '500',
        color: theme.palette.primary.main,
    },
    '& > ul': {
        paddingLeft: '16px',
        '& li': {
            padding: '0px',
            listStyle: 'disc',
            display: 'list-item',
            '& div > span': {
                fontSize: '14px',
                fontWeight: 400,
                color: theme.palette.athos.custom02,
            },
        },
    },
});

export const FormTypography = styled(Typography)({
    gap: '8px',
    display: 'flex',
    fontSize: '14px',
    fontWeight: '400',
    padding: '24px 32px',
    flexDirection: 'column',
    color: theme.palette.athos.custom02,
});
