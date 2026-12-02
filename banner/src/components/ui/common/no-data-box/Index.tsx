import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container } from '@/components/ui/common/no-data-box/style/Index.style';

const NoDataBox: React.FC<
    {
        text: string
    }
> = (
    {
        text
    }
) => {
        return (
            <Container>
                <Typography sx={{ whiteSpace: 'pre-line' }}>{text}</Typography>
            </Container>
        );
    };

export default NoDataBox;
