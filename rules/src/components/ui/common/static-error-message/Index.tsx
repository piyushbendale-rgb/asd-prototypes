import theme from '@/components/theme';
import Typography from '@/components/ui/common/elements/layout/Typography';

const StaticErrorMessage: React.FC<
    {
        errorMessage: string;
    }
> = (
    {
        errorMessage
    }
) => <Typography sx={{ '&&': { color: theme.palette.dev.custom03 } }}>{errorMessage}</Typography>;

export default StaticErrorMessage;
