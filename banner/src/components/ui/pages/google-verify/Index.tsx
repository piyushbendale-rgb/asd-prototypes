import PageHeader from '@/components/ui/application/page-header/Index';
import PageContent from '@/components/ui/pages/google-verify/PageContent';
import { Container, Wrapper } from '@/components/ui/pages/google-verify/styles/Index.style';

const GoogleVerify = () => {
    return (
        <Container>
            <Wrapper>
                <PageHeader />
                <PageContent />
            </Wrapper>
        </Container>
    );
};

export default GoogleVerify;
