import React from 'react';
import { Section, Header, Title } from '@/components/ui/common/preview-card/styles/ProductSection.style';

export const ProductSection: React.FC<
    {
        title: string;
        nounLabel?: string | null;
        icon?: React.ReactNode;
        children?: React.ReactNode;
        additionaldata?: React.ReactNode;
    }
> = (
    {
        title,
        nounLabel,
        icon,
        children,
        additionaldata
    }
) => {

        return (
            <Section>
                <Header nounLabel={nounLabel}>
                    {icon}
                    <Title>{title}{additionaldata}</Title>
                    {nounLabel && <Title>&nbsp;/ {nounLabel}</Title>}
                </Header>
                {children}
                
            </Section>
        );
    };
