import ProgressLoad from '@/components/ui/pages/data-sync/ProgressLoad';
import ProgressExtract from '@/components/ui/pages/data-sync/ProgressExtract';
import ProgressTransform from '@/components/ui/pages/data-sync/ProgressTransform';
import { Container } from '@/components/ui/pages/data-sync/styles/Progress.style';

const Progress: React.FC = () => {
    return (
        <Container>
            <ProgressExtract />
            <ProgressTransform />
            <ProgressLoad />
        </Container>
    );
};

export default Progress;
