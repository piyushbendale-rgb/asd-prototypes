import React, { FC, ReactNode } from 'react';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { Container, Content, LeftContent } from '@/components/ui/common/marketing-page/styles/Index.style';

const MarketingPage: FC<
    {
        title?: string,
        subtitle?: ReactNode | string,
        CntCustomerSuccessText?: string,
        headerTitle: string,
        headerIcon?: string
        CustomerSuccessEmailID?: string;
        children?: ReactNode;
    }
> = (
    {
        title,
        subtitle,
        CntCustomerSuccessText,
        headerTitle,
        headerIcon,
        CustomerSuccessEmailID,
        children
    }
) => {
        const IconComponent = headerIcon ? Icons[headerIcon] : null;
        return (
            <Container>
                <Box>
                    <Typography>
                        {headerTitle}
                    </Typography>
                    {IconComponent && <IconComponent />}
                </Box>
                <Content>
                    {children
                        ? children
                        : <LeftContent>
                            <Box>
                                <Typography>{title}</Typography>
                                <Typography>{subtitle}</Typography>
                                <ReplaceStringKeyword
                                    inputText={CntCustomerSuccessText ?? ''}
                                    searchText='__EmailID__'>
                                    <Link
                                        href={`mailto:${CustomerSuccessEmailID}`}
                                        target='_blank'
                                        label={CustomerSuccessEmailID}
                                        showUnderline={true}
                                    />
                                </ReplaceStringKeyword>
                            </Box>
                        </LeftContent>
                    }
                </Content>
            </Container>
        );
    };

export default MarketingPage;
