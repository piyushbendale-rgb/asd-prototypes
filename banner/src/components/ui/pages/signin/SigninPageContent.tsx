import Image from 'next/image';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import SigninForm from '@/components/ui/pages/signin/SigninForm';
import AthosLogo from '@/assets/images/logos/athos-logo-home-page.png';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { ForgotLink, Container, Content, ForgotPasswordSection, Logo, Title } from '@/components/ui/pages/signin/styles/SigninPageContent.style';

const SigninPageContent = () => {
    const { translations } = useTranslation();
    return (
        <Container>
            <Content>
                <Logo>
                    <Image src={AthosLogo} alt='Athos Logo' />
                </Logo>
                <Title>{translations.signIn!.signInSectionTitle}</Title>
                <SigninForm />
                <ForgotPasswordSection>
                    <ForgotLink>
                        <Link href='/forgot-password'>
                            {translations.signIn!.signInForgotText}
                        </Link>
                    </ForgotLink>
                    <ReplaceStringKeyword
                        inputText={translations.signIn!.signInContactUsText}
                        searchText='__LINK__'>
                        <Link
                            target='_blank'
                            label={translations.signIn!.signInContactUsLink}
                            href={translations.signIn!.contactUsRedirectLink}
                        />
                    </ReplaceStringKeyword>
                </ForgotPasswordSection>
            </Content>
        </Container>

    );
};

export default SigninPageContent;
