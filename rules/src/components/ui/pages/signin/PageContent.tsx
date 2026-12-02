import { RootState, useAppSelector } from '@/store';
import MarketingPage from '@/components/ui/pages/signin/MarketingPage';
import MfaPageContent from '@/components/ui/pages/signin/MfaPageContent';
import SigninPageContent from '@/components/ui/pages/signin/SigninPageContent';
import { Container } from '@/components/ui/pages/signin/styles/Pagecontent.style';

const PageContent = () => {
    const { authMFADetails } = useAppSelector((state: RootState) => state.authState);

    return (
        <Container>
            {authMFADetails?.mfaRequired
                ? <MfaPageContent />
                : <>
                    <SigninPageContent />
                    <MarketingPage />
                </>
            }
        </Container>

    );
};

export default PageContent;
