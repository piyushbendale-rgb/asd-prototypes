import { Box } from '@mui/material';
import { ReactNode, useState } from 'react';
import { parseHtmlString } from '@/utils/html';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import { ProductDetails } from '@/components/ui/common/product-card/ProductDetails';
import { TitleContainer, Card, CardMediaBox, Container, CardAction, ProductSubTitle, ProductTopLabel, TitleWrapper, ProductTitle } from '@/components/ui/common/mini-product-card/styles/Index.style';

export const MiniProductCard: React.FC<
    {
        title: string;
        topLabel?: string | null;
        action?: ReactNode;
        actionOnHover?: ReactNode;
        subTitle?: string | null;
        media?: { title: string; image: string };
        children?: ReactNode;
        productItems: { label: string, value: string }[];
    }
> = (
    {
        title,
        topLabel,
        media,
        action,
        actionOnHover,
        subTitle,
        children,
        productItems
    }
) => {
        const [isCardFocused, setFocus] = useState(false);
        return (
            <Card
                onMouseOver={() => setFocus(true)}
                onMouseOut={() => setFocus(false)}
            >
                <Container>
                    {
                        (!isCardFocused || !actionOnHover) && action &&
                        <CardAction>
                            {action}
                        </CardAction>
                    }
                    {
                        isCardFocused && actionOnHover &&
                        <CardAction>
                            {actionOnHover}
                        </CardAction>
                    }
                    {media &&
                        <CardMediaBox>
                            <Box
                                component={'img'}
                                alt={media.title}
                                src={media.image}
                                sx={{ width: '60px', marginRight: '10px' }}
                            />
                        </CardMediaBox>
                    }
                    <TitleContainer>
                        <TitleWrapper>
                            {topLabel && <ProductTopLabel>{topLabel}</ProductTopLabel>}
                            {title
                                && <ProductTitle>
                                    <EllipsisTooltip>{parseHtmlString(`${title ?? ''}`, 'span')}</EllipsisTooltip>
                                </ProductTitle>
                            }
                            {subTitle && <ProductSubTitle>{subTitle}</ProductSubTitle>}
                        </TitleWrapper>
                        <Box>
                            <ProductDetails productItems={productItems} />
                        </Box>
                        {children && <Box>{children}</Box>}
                    </TitleContainer>
                </Container>
            </Card>
        );
    };
