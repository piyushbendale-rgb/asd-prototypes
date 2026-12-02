import theme from '@/components/theme';
import React, { useState } from 'react';
import { useAppSelector, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { PersonalizationProductLookup } from '@/models/PersonalizationProductLookup';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { ContentBox, TitleBox, IconButton, SkuSection, SubTitle, CardMediaBox, InvalidProductBox, ProductInfoBox, ProductSubTitle, ProductTitle, Section, SiblingCard, SiblingContainer, SiblingPopupContainer } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/styles/SiblingPopup.style';

const EMPTY_PRODUCT_LOOKUP_RESULTS = {};

const SiblingPopup: React.FC<
    {
        onProductAdd: (_id: string) => void,
        onProductRemove: (_index: number) => void,
        product: PersonalizationProductLookup;
        addedProducts: string[]
    }
> = (
    {
        onProductAdd,
        onProductRemove,
        product,
        addedProducts
    }
) => {
        const { translations } = useTranslation();
        const [isHovered, setIsHovered] = useState<string>('');
        const productLookupResults = useSyncExternalWindowStore('personalizationProductLookupResults') ?? EMPTY_PRODUCT_LOOKUP_RESULTS;
        const { isSiblingProductsLoading } = useAppSelector(state => state.boostAdminState);

        const handleClick = (siblingProduct: PersonalizationProductLookup) => {
            if (addedProducts.includes(siblingProduct.id) || addedProducts.includes(siblingProduct.sku)) {
                let productIndex = addedProducts.indexOf(siblingProduct.id);
                if (productIndex === -1) {
                    productIndex = addedProducts.indexOf(siblingProduct.sku);
                }
                onProductRemove(productIndex);
            }
            else {
                onProductAdd(siblingProduct.id);
            }
        };

        return (
            <SiblingPopupContainer>
                <Section>
                    {product.imageLink &&
                        <CardMediaBox>
                            <CardMedia
                                component={'img'}
                                alt={product.name}
                                src={product.imageLink}
                            />
                        </CardMediaBox>
                    }
                    <Box sx={{ marginInline: '8px', flex: 1 }}>
                        <Box>
                            <ProductTitle>{product.name}</ProductTitle>
                            <SubTitle>
                                <Typography>
                                    {translations.personalizationSettings!.siblingPopupProductIdLabel}
                                </Typography>
                                <Typography>
                                    {product.id}
                                </Typography>
                            </SubTitle>
                        </Box>
                    </Box>
                </Section>
                <SkuSection>
                    <Typography>{translations.personalizationSettings!.siblingPopupSKULabel}</Typography>
                    <Typography>{product.sku ?? '-'}</Typography>
                </SkuSection>
                <SiblingContainer onMouseLeave={() => setIsHovered('')}>
                    <Typography sx={{}}>{translations.personalizationSettings!.siblingPopupSiblingProductsLabel}</Typography>
                    {isSiblingProductsLoading
                        ? <Box sx={{ display: 'flex', justifyContent: 'center', padding: '16px' }}>
                            <CircularProgress size='20px' />
                        </Box>
                        : product.siblingIds?.map((id) => {
                            const siblingProduct = productLookupResults[id];
                            if (!siblingProduct) return null;
                            const isAdded = addedProducts.includes(siblingProduct.id) || addedProducts.includes(siblingProduct.sku);
                            const hideInfo = siblingProduct?.isExcluded;
                            return (
                                <SiblingCard key={id} onMouseEnter={() => setIsHovered(id)}>
                                    {siblingProduct.imageLink &&
                                        <CardMediaBox>
                                            <CardMedia
                                                component={'img'}
                                                alt={siblingProduct.name}
                                                src={siblingProduct.imageLink}
                                            />
                                        </CardMediaBox>
                                    }

                                    <ContentBox>
                                        <ProductTitle><EllipsisTooltip>{siblingProduct.name}</EllipsisTooltip></ProductTitle>
                                        <Box>
                                            <InvalidProductBox hide={isHovered === id && hideInfo}>
                                                <Typography>
                                                    {siblingProduct?.isInactive
                                                        ? translations.personalizationSettings!.productInactive
                                                        : translations.personalizationSettings!.productExcluded
                                                    }
                                                </Typography>
                                            </InvalidProductBox>
                                            <ProductInfoBox hide={isHovered === id && hideInfo}>
                                                <TitleBox>
                                                    <ProductSubTitle>
                                                        {translations.personalizationSettings!.siblingPopupProductIdLabel}
                                                    </ProductSubTitle>
                                                    <ProductSubTitle>
                                                        {siblingProduct.id}
                                                    </ProductSubTitle>
                                                </TitleBox>
                                                <TitleBox>
                                                    <ProductSubTitle>
                                                        {translations.personalizationSettings!.siblingPopupSKULabel}
                                                    </ProductSubTitle>
                                                    <ProductSubTitle>
                                                        {siblingProduct.sku}
                                                    </ProductSubTitle>
                                                </TitleBox>
                                            </ProductInfoBox>
                                        </Box>
                                    </ContentBox>
                                    {siblingProduct?.isExcluded ?
                                        <Icons.WarningAmberOutlined sx={{ color: theme.palette.warning.main }} />
                                        : <IconButton
                                            disableRipple
                                            disableFocusRipple
                                            size='small'
                                            isAdded={isAdded}
                                            onClick={() => handleClick(siblingProduct)}
                                        >
                                            {isAdded
                                                ? <Icons.Remove />
                                                : <Icons.Add />
                                            }
                                        </IconButton>
                                    }
                                </SiblingCard>
                            );
                    })}
                </SiblingContainer>
            </SiblingPopupContainer>
        );
    };

export default SiblingPopup;
