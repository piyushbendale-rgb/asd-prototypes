import { ReactNode, useState } from 'react';
import { parseHtmlString } from '@/utils/html';
import Noimage from '@/assets/images/no-image.png';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import { ProductDetails } from '@/components/ui/common/product-card/ProductDetails';
import { Card, CardAction, ProductTitle, CardMediaBox, Wrapper, Content } from '@/components/ui/common/product-card/styles/Index.style';

export const ProductCard: React.FC<
    {
        title: string;
        action?: ReactNode;
        actionOnHover?: ReactNode;
        children?: React.ReactNode;
        media?: { title: string; image: string };
        isHybridSearch?: boolean;
        productItems: { label: string, value: string, children?: React.ReactNode }[];
        isPinningEnabled?: boolean;
        hasUnpinningRuleApplied?: boolean;
    }
> = (
    {
        title,
        media,
        action,
        children,
        isHybridSearch,
        productItems,
        actionOnHover,
        isPinningEnabled,
        hasUnpinningRuleApplied
    }
) => {

        const [isCardFocused, setFocus] = useState(false);

        return (
            <Card
                isPinningEnabled={isPinningEnabled}
                hasUnpinningRuleApplied={hasUnpinningRuleApplied}
                onMouseOver={() => setFocus(true)}
                onMouseOut={() => setFocus(false)}
            >
                {(!isCardFocused || !actionOnHover) && action &&
                    <CardAction>
                        {action}
                    </CardAction>
                }
                {isCardFocused && actionOnHover &&
                    <CardAction>
                        {actionOnHover}
                    </CardAction>
                }
                <Wrapper data-id='product-card-wrapper'>
                    <CardMediaBox>
                        <Box className='image-wrapper'>
                            <CardMedia
                                src={media?.image || Noimage.src}
                                alt={media?.title || 'No image'}
                                onError={(e) => {
                                    const target = e.currentTarget as HTMLImageElement;
                                    target.onerror = null;
                                    target.src = Noimage.src;
                                }}
                            />
                            {isHybridSearch
                                && <Box className='badge-overlay'>
                                    <Icons.SparkleSecondaryMain />
                                </Box>
                            }
                        </Box>
                    </CardMediaBox>
                    <Content>
                        <ProductTitle>
                            <EllipsisTooltip>
                                {parseHtmlString(`${title ?? ''}`, 'span')}
                            </EllipsisTooltip>
                        </ProductTitle>
                        <ProductDetails productItems={productItems} />
                    </Content>
                </Wrapper>
                {children}
            </Card>
        );
    };
