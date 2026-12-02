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
import { setActiveSectionAction } from '@/store/site-recommendation-editor/action';
import { resetSelectedProductAction } from '@/store/site-recommendation-products/action';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { PersonalizationEditorSettingsTypes } from '@/enums/personalization-editor-navigation-types';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import ProductDetailsSkeleton from '@/components/ui/pages/on-site/recommendation-profiles/products/ProductDetailsSkeleton';
import { REC_TYPE_LABELS, WHY_RECOMMENDED_LABELS } from '@/components/ui/pages/on-site/recommendation-profiles/products/constants';
import { Container, Title, CardMediaBox, ProductDetailItem, ProductTitle, ProductHeader, ProductContent, Categories, InfoBox, ProductInfo, ProductDetail, ProductDetailKey, ProductDetailValue, ProductDetailsContainer, ProductDetailsLeft, SubTitle, TitleSubTitleWrapper } from '@/components/ui/pages/on-site/recommendation-profiles/products/styles/ProductDetails.style';

const CATEGORY_DISPLAY_LIMIT = 10;

const ProductDetails: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { values } = useFormikContext<FormData>();
    const { translations, locale } = useTranslation();
    const [showAllCategories, setShowAllCategories] = useState(false);
    const { recTypes } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
    const { selectedProduct, isSelectedProductLoading, seedProduct, seedProductCategories } = useAppSelector((state: RootState) => state.siteRecommendationProductsState);

    const getRecTypeLabel = (recType?: RecommendationType) => {
        if (recType === RecommendationType.topSellAtt || recType === RecommendationType.topSellAttManual) {
            return values.recType === 'trending' && values.trendingType === 'brand'
                ? translations.recommendationProfiles!.trendingBrand
                : translations.recommendationProfiles!.trendingCategory;
        }
        return recType ? translations.recommendationProfiles![REC_TYPE_LABELS?.[recType] || ''] ?? null : null;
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
                            {translations.recommendationProfiles!.productDetailsTitle}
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
                                alt={selectedProduct.name || translations.recommendationProfiles!.productNoImageAltLabel}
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
                                            {translations.recommendationProfiles!.productDetailsSKULabel}:
                                        </ProductDetailKey>
                                        <ProductDetailValue>{selectedProduct.sku}</ProductDetailValue>
                                    </ProductDetail>
                                    <ProductDetail>
                                        <ProductDetailKey>
                                            {translations.recommendationProfiles!.productDetailsPriceLabel}:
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
                                            {translations.recommendationProfiles!.productDetailsTotalViewsLabel}:
                                        </ProductDetailKey>
                                        <ProductDetailValue>
                                            {selectedProduct.totalViews || translations.recommendationProfiles!.lastUpdateNotAvailableLabel}
                                        </ProductDetailValue>
                                    </ProductDetail>
                                    <ProductDetail>
                                        <ProductDetailKey>
                                            {translations.recommendationProfiles!.productDetailsTotalSalesLabel}:
                                        </ProductDetailKey>
                                        <ProductDetailValue>
                                            {selectedProduct.totalSales || translations.recommendationProfiles!.lastUpdateNotAvailableLabel}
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
                                        )
                                        && (
                                            <ProductDetail>
                                                <ProductDetailKey>
                                                    {translations.recommendationProfiles![WHY_RECOMMENDED_LABELS[selectedProduct.recType] ?? '']}:
                                                </ProductDetailKey>
                                                <ProductDetailValue>
                                                    {selectedProduct.numCommon ?? translations.recommendationProfiles!.notAvailableLabel}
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
                                {translations.recommendationProfiles!.productDetailsExclusionRulesLabel}
                            </Title>
                            <Box>
                                <ProductDetailItem>{selectedProduct?.exclusions}</ProductDetailItem>
                            </Box>
                        </Categories>
                    }
                    {(selectedProduct.contextualTags?.length ?? 0) > 0
                        && <Categories>
                            <Title>
                                {translations.recommendationProfiles!.productDetailsContextualTagLabel}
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
                            <Title>{translations.recommendationProfiles!.productDetailsBoostRulesLabel}</Title>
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
                                {translations.recommendationProfiles!.productDetailsBrandLabel}
                            </Title>
                            <ProductDetailItem>{selectedProduct.brand}</ProductDetailItem>
                        </Categories>
                    }
                    {recommendationCategories.length > 0
                        && <Categories>
                            <Title>
                                {translations.recommendationProfiles!.productDetailsCategoriesLabel}
                            </Title>
                            {isComparingWithSeed
                                ? <>
                                    <TitleSubTitleWrapper>
                                        <Title>
                                            {translations.recommendationProfiles!.matchingCategoriesText}
                                        </Title>
                                        <SubTitle>{matchingCategories.length} {translations.recommendationProfiles!.categoriesMatchingText}</SubTitle>
                                    </TitleSubTitleWrapper>
                                    <Box>
                                        {applyCategoryLimit(matchingCategories).map(category => (
                                            <ProductDetailItem key={category.id}>{category.name}</ProductDetailItem>
                                        ))}
                                    </Box>
                                    <TitleSubTitleWrapper>
                                        <Title>
                                            {translations.recommendationProfiles!.nonMatchingCategoriesText}
                                        </Title>
                                        <SubTitle>{nonMatchingCategories.length} {translations.recommendationProfiles!.categoriesNonMatchingText}</SubTitle>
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
                                    {translations.recommendationProfiles!.categoriesViewAllButtonLabel}
                                </Button>
                            )}
                        </Categories>
                    }
                    {values.recType !== recTypes.HAND_PICKED
                        && <InfoBox>
                            <Title>
                                {translations.recommendationProfiles!.productDetailsInfoTitle}
                            </Title>
                            <Typography>
                                {translations.recommendationProfiles!.productDetailsInfoDescriptionLine1}
                            </Typography>
                            <Typography>
                                {translations.recommendationProfiles!.productDetailsInfoDescriptionLine2}
                            </Typography>
                        </InfoBox>
                    }
                </Container>
            }
        </ProductDetailsSkeleton>
    );
};

export default ProductDetails;
