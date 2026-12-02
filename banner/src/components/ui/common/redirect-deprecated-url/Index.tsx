import { useRouter } from 'next/router';
import React, { useEffect } from 'react';
import { useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, Content } from '@/components/ui/common/redirect-deprecated-url/styles/Index.style';

const RedirectDeprecatedUrl: React.FC<
    {
        toUrl: string;
    }
> = (
    {
        toUrl
    }
) => {
        const router = useRouter();
        const { translations } = useTranslation();

        useEffect(() => {
            router.replace(toUrl);
        }, [toUrl, router]);

        return (
            <Container>
                <Content>
                    <Box>
                        <Typography>{translations.application!.redirect.redirectContentTitle}</Typography>
                        <Typography>{translations.application!.redirect.redirectContentSubtitle}</Typography>
                    </Box>
                </Content>
            </Container>
        );
    };

export default RedirectDeprecatedUrl;
