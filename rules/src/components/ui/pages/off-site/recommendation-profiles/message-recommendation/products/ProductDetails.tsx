import React, { useState } from 'react';
import { useFormikContext } from 'formik';
import Noimage from '@/assets/images/no-image.png';
import { decodeHtmlEntities } from '@/utils/string';
import { RecommendationType } from '@/enums/rec-type';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { setActiveSectionAction } from '@/store/email-recommendation-editor/action';
import { resetSelectedProductAction } from '@/store/email-recommendation-products/action';
import { PersonalizationEditorSettingsTypes } from '@/enums/personalization-editor-navigation-types';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import ProductDetailsSkeleton from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/ProductDetailsSkeleton';
import { REC_TYPE_LABELS, WHY_RECOMMENDED_LABELS } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/constants';
import { Container, Title, CardMediaBox, ProductDetailItem, ProductTitle, ProductHeader, ProductContent, Categories, InfoBox, ProductInfo, ProductDetail, ProductDetailKey, ProductDetailValue, ProductDetailsContainer, ProductDetailsLeft, SubTitle, TitleSubTitleWrapper } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/styles/ProductDetails.style';

const CATEGORY_DISPLAY_LIMIT = 10;

const ProductDetails: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { values } = useFormikContext<FormData>();
    const { translations, locale } = useTranslation();
    const [showAllCategories, setShowAllCategories] = useState(false);
    const { recTypes } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
    const { selectedProduct, isSelectedProductLoading, seedProduct, seedProductCategories } = useAppSelector((state: RootState) => state.emailRecommendationProductsState);

    const getRecTypeLabel = (recType?: RecommendationType) => {
        if (recType === RecommendationType.topSellAtt || recType === RecommendationType.topSellAttManual) {
            return values.recType === 'trending' && values.trendingType === 'brand'
                ? translations.marketingAutomation!.trendingBrand
                : translations.marketingAutomation!.trendingCategory;
        }
        return recType ? translations.marketingAutomation![REC_TYPE_LABELS?.[recType] || ''] ?? null : null;
    };

    const recommendationCategories = selectedProduct?.categories ?? [];
    const isComparingWithSeed = selectedProduct?.id !== seedProduct?.uid && (seedProductCategories?.length ?? 0) > 0;
    const seedCategoryIds = new Set(seedProductCategories?.map(category => category.id));

    const { matchingCategories, nonMatchingCategories } = !isComparingWithSeed
        ? { matchingCategories: [], nonMatchingCategories: [] }
        : recommendationCategories.reduce((groups, category) => {
            if (seedCategoryIds.has(category.id)) {
                groups.matchingCategories.push(category);
            } else {
                groups.nonMatchingCategories.push(category);
            }
            return groups;
        },
            {
                matchingCategories: [] as typeof recommendationCategories,
                nonMatchingCategories: [] as typeof recommendationCategories
            }
        );

    const applyCategoryLimit = (categories: typeof recommendationCategories) =>
        showAllCategories ? categories : categories.slice(0, CATEGORY_DISPLAY_LIMIT);

    const isCategoryLimitExceeded = isComparingWithSeed
        ? matchingCategories.length > CATEGORY_DISPLAY_LIMIT
        || nonMatchingCategories.length > CATEGORY_DISPLAY_LIMIT
        : recommendationCategories.length > CATEGORY_DISPLAY_LIMIT;

    const showViewAllButton = !showAllCategories && isCategoryLimitExceeded;

    return (
        <ProductDetailsSkeleton loading={isSelectedProductLoading}>
            {selectedProduct
                && <Container>
                    <ProductHeader>
                        <Title>
                            {translations.marketingAutomation!.productDetailsTitle}
                        </Title>
                        <IconButton
                            onClick={() => {
                                appDispatch(resetSelectedProductAction());
                                appDispatch(setActiveSectionAction(PersonalizationEditorSettingsTypes.DETAILS));
                            }}
                        >
                            <Icons.KeyboardArrowRight />
                        </IconButton>
                    </ProductHeader>
                    <ProductContent>
                        <CardMediaBox>
                            <CardMedia
                                src={selectedProduct.imageUrl || Noimage.src}
                                alt={selectedProduct.name || translations.marketingAutomation!.productNoImageAltLabel}
                                onError={(e) => {
                                    const target = e.currentTarget as HTMLImageElement;
                                    target.onerror = null;
                                    target.src = Noimage.src;
                                }}
                            />
                        </CardMediaBox>
                        <ProductInfo>
                            {getRecTypeLabel(selectedProduct?.recType)
                                && <ProductDetailItem>{getRecTypeLabel(selectedProduct?.recType)}</ProductDetailItem>
                            }
                            <ProductTitle>
                                <EllipsisTooltip lineClamp={2}>
                                    {decodeHtmlEntities(selectedProduct.name)}
                                </EllipsisTooltip>
                            </ProductTitle>
                            <ProductDetailsContainer>
                                <ProductDetailsLeft>
                                    <ProductDetail>
                                        <ProductDetailKey>
                                            {translations.marketingAutomation!.productDetailsSKULabel}:
                                        </ProductDetailKey>
                                        <ProductDetailValue>{selectedProduct.sku}</ProductDetailValue>
                                    </ProductDetail>
                                    <ProductDetail>
                                        <ProductDetailKey>
                                            {translations.marketingAutomation!.productDetailsPriceLabel}:
                                        </ProductDetailKey>
                                        <ProductDetailValue>
                                            {selectedProduct.price !== null && !isNaN(Number(selectedProduct.price))
                                                ? Number(selectedProduct.price).toLocaleString(locale, {
                                                    style: 'currency',
                                                    currency: selectedWebsite.currencyCode || 'USD',
                                                })
                                                : '-'}
                                        </ProductDetailValue>
                                    </ProductDetail>
                                    <ProductDetail>
                                        <ProductDetailKey>
                                            {translations.marketingAutomation!.productDetailsTotalViewsLabel}:
                                        </ProductDetailKey>
                                        <ProductDetailValue>
                                            {selectedProduct.totalViews || translations.marketingAutomation!.lastUpdateNotAvailableLabel}
                                        </ProductDetailValue>
                                    </ProductDetail>
                                    <ProductDetail>
                                        <ProductDetailKey>
                                            {translations.marketingAutomation!.productDetailsTotalSalesLabel}:
                                        </ProductDetailKey>
                                        <ProductDetailValue>
                                            {selectedProduct.totalSales || translations.marketingAutomation!.lastUpdateNotAvailableLabel}
                                        </ProductDetailValue>
                                    </ProductDetail>
                                    {selectedProduct.recType
                                        && (
                                            (values.recType === 'similar'
                                                && (selectedProduct.recType === RecommendationType.clickStreamNonUpsell
                                                    || selectedProduct.recType === RecommendationType.clickStreamToClickStream
                                                    || selectedProduct.recType === RecommendationType.clickStreamToBuy)
                                            )
                                            || (values.recType === 'cross-sell'
                                                && (selectedProduct.recType === RecommendationType.crossSellActionToAction
                                                    || selectedProduct.recType === RecommendationType.crossSellAttToAtt)
                                            )
                                        ) && (
                                            <ProductDetail>
                                                <ProductDetailKey>
                                                    {translations.marketingAutomation![WHY_RECOMMENDED_LABELS[selectedProduct.recType] ?? '']}:
                                                </ProductDetailKey>
                                                <ProductDetailValue>
                                                    {selectedProduct.numCommon ?? translations.marketingAutomation!.notAvailableLabel}
                                                </ProductDetailValue>
                                            </ProductDetail>
                                        )
                                    }
                                </ProductDetailsLeft>
                            </ProductDetailsContainer>
                        </ProductInfo>
                    </ProductContent>
                    {selectedProduct.exclusions
                        && <Categories>
                            <Title>
                                {translations.marketingAutomation!.productDetailsExclusionRulesLabel}
                            </Title>
                            <Box>
                                <ProductDetailItem>{selectedProduct?.exclusions}</ProductDetailItem>
                            </Box>
                        </Categories>
                    }
                    {(selectedProduct.contextualTags?.length ?? 0) > 0
                        && <Categories>
                            <Title>
                                {translations.marketingAutomation!.productDetailsContextualTagLabel}
                            </Title>
                            <Box>
                                {selectedProduct.contextualTags?.map((contextual: string) => (
                                    <ProductDetailItem key={contextual}>{contextual}</ProductDetailItem>
                                ))}
                            </Box>
                        </Categories>
                    }
                    {(selectedProduct.boosts?.length ?? 0) > 0
                        && <Categories>
                            <Title>{translations.marketingAutomation!.productDetailsBoostRulesLabel}</Title>
                            <Box>
                                {selectedProduct.boosts?.map((boost: string) => (
                                    <ProductDetailItem key={boost}>{boost}</ProductDetailItem>
                                ))}
                            </Box>
                        </Categories>
                    }
                    {selectedProduct.brand
                        && <Categories>
                            <Title>
                                {translations.marketingAutomation!.productDetailsBrandLabel}
                            </Title>
                            <ProductDetailItem>{selectedProduct.brand}</ProductDetailItem>
                        </Categories>
                    }
                    {recommendationCategories.length > 0
                        && <Categories>
                            <Title>
                                {translations.marketingAutomation!.productDetailsCategoriesLabel}
                            </Title>
                            {isComparingWithSeed
                                ? <>
                                    <TitleSubTitleWrapper>
                                        <Title>
                                            {translations.marketingAutomation!.matchingCategoriesText}
                                        </Title>
                                        <SubTitle>{matchingCategories.length} {translations.marketingAutomation!.categoriesMatchingText}</SubTitle>
                                    </TitleSubTitleWrapper>
                                    <Box>
                                        {applyCategoryLimit(matchingCategories).map(category => (
                                            <ProductDetailItem key={category.id}>{category.name}</ProductDetailItem>
                                        ))}
                                    </Box>
                                    <TitleSubTitleWrapper>
                                        <Title>
                                            {translations.marketingAutomation!.nonMatchingCategoriesText}
                                        </Title>
                                        <SubTitle>{nonMatchingCategories.length} {translations.marketingAutomation!.categoriesNonMatchingText}</SubTitle>
                                    </TitleSubTitleWrapper>
                                    <Box>
                                        {applyCategoryLimit(nonMatchingCategories).map(category => (
                                            <ProductDetailItem key={category.id}>{category.name}</ProductDetailItem>
                                        ))}
                                    </Box>
                                </> :
                                <Box>
                                    {applyCategoryLimit(recommendationCategories).map(category => (
                                        <ProductDetailItem key={category.id}>{category.name}</ProductDetailItem>
                                    ))}
                                </Box>
                            }
                            {showViewAllButton && (
                                <Button onClick={() => setShowAllCategories(true)}>
                                    {translations.marketingAutomation!.categoriesViewAllButtonLabel}
                                </Button>
                            )}
                        </Categories>
                    }
                    {values.recType !== recTypes.HAND_PICKED
                        && <InfoBox>
                            <Title>
                                {translations.marketingAutomation!.productDetailsInfoTitle}
                            </Title>
                            <Typography>
                                {translations.marketingAutomation!.productDetailsInfoDescriptionLine1}
                            </Typography>
                            <Typography>
                                {translations.marketingAutomation!.productDetailsInfoDescriptionLine2}
                            </Typography>
                        </InfoBox>
                    }
                </Container>
            }
        </ProductDetailsSkeleton>
    );
};

export default ProductDetails;
