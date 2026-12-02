import React from 'react';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { quickNavLinks } from '@/components/ui/pages/dashboard/constants';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Card, Container, IconBox } from '@/components/ui/pages/dashboard/styles/QuickNavLinks.style';

const QuickNavLinks = () => {
    const { translations } = useTranslation();

    return (
        <Container>
            {quickNavLinks.map((card, index) => {
                const IconComponent = Icons[card.icon];
                return (
                    <Link href={`${card.route}`} key={index}>
                        <Card>
                            <IconBox name={card.name}><IconComponent /></IconBox>
                            <Box>
                                <Typography>
                                    {translations.dashboard![`quickLinkTitle-${card.name}`]}
                                </Typography>
                                <Typography>
                                    {translations.dashboard![`quickLinkDescrpition-${card.name}`]}
                                </Typography>
                            </Box>
                        </Card>
                    </Link>
                );
            })}
        </Container>
    );
};

export default QuickNavLinks;
