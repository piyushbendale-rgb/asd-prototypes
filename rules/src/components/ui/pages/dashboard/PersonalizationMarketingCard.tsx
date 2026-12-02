import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/elements/navigation/Link';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import PersonalizationMarketingImage from '@/assets/images/personalization-marketing-image.png';
import { Container, Content, ImageBlock } from '@/components/ui/pages/dashboard/styles/PersonalizationMarketingCard.style';

const PersonalizationMarketingCard: React.FC = () => {
    const { translations } = useTranslation();

    return (
        <Container>
            <Content>
                <Typography>{translations.dashboard!.PersonalizationMarketingTitle}</Typography>
                <Typography>{translations.dashboard!.PersonalizationMarketingSubTitle}</Typography>
                <Link href={'/on-site/recommendation-profiles'}>
                    <Button variant='contained'>
                        {translations.dashboard!.PersonalizationMarketingButtonText}
                    </Button>
                </Link>
            </Content>
            <ImageBlock>
                <Image src={PersonalizationMarketingImage} alt='PersonalizationMarketingImage' />
            </ImageBlock>
        </Container>
    );
};

export default PersonalizationMarketingCard;
