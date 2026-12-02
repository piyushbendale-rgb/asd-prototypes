import Icons from '@//components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container } from '@/components/ui/common/static-alert-bar/styles/Index.style';

const StaticAlertBar: React.FC<
    {
        open: boolean;
        message: string;
        variantType?: string
    }
> = (
    {
        open,
        message,

        variantType = 'SAVE'
    }
) => {
        return (
            <Container open={open} variantType={variantType}>
                <Icons.DoDisturb />
                <Box><Typography>{message}</Typography></Box>
            </Container>
        );
    };

export default StaticAlertBar;
