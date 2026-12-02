import React from 'react';
import { UserRole } from '@/enums/user-roles';
import { Product } from '@/models/PreviewProducts';
import Icons from '@/components/ui/common/elements/Icons';
import { convertRelativeUrlToAbsolute } from '@/utils/url';
import Box from '@/components/ui/common/elements/layout/Box';
import { slotVariationsColors } from '@/store/campaign-editor/slice';
import { PreviewCard } from '@/components/ui/common/preview-card/Index';
import { toggleViewDetailModalAction } from '@/store/search-preview/action';
import GroupBorderOverlay from '@/components/ui/common/group-border-overlay/Index';
import Banners from '@/components/ui/pages/search-preview/page-content/product-list-section/Banners';
import Boosts from '@/components/ui/pages/search-preview/page-content/product-list-section/sections/Boosts';
import Badges from '@/components/ui/pages/search-preview/page-content/product-list-section/sections/Badges';
import HardSorts from '@/components/ui/pages/search-preview/page-content/product-list-section/sections/HardSorts';
import ProductType from '@/components/ui/pages/search-preview/page-content/product-list-section/sections/ProductType';
import SearchLogic from '@/components/ui/pages/search-preview/page-content/product-list-section/sections/SearchLogic';
import { useAppDispatch, useAppSelector, RootState, useTranslation, useSelectedWebsite, useUserOrgRoles } from '@/store';
import Merchandising from '@/components/ui/pages/search-preview/page-content/product-list-section/sections/Merchandising';
import SelectedFields from '@/components/ui/pages/search-preview/page-content/product-list-section/sections/SelectedFields';
import Intellisuggest from '@/components/ui/pages/search-preview/page-content/product-list-section/sections/Intellisuggest';
import DataEnrichment from '@/components/ui/pages/search-preview/page-content/product-list-section/sections/DataEnrichment';
import { ProductContainer, SlotChip, SlotIndexBadge, PreviewCardWrapper } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/Index.style';

type InlineBanner = { config: { position: { index: number, slotIndex?: number } }, value: string };

const ProductList = () => {
    const appDispatch = useAppDispatch();
    const orgLevelRoles = useUserOrgRoles();
    const { translations, locale } = useTranslation();
    const { previewProducts: { results: products, debug, pagination, searchQuery: isActiveRequest, merchandising }, productCardSettings } = useAppSelector((state: RootState) => state.searchPreviewState);
    const selectedWebsite = useSelectedWebsite();

    const computeProductListWithInlineBanners = (): Array<Product | { type: 'banner'; value: any[] }> => {
        const pageOffset = (pagination.currentPage - 1) * pagination.perPage;
        const pageEnd = pageOffset + pagination.perPage;

        const allInlineBanners = [...(merchandising?.content?.['inline'] ?? [])]
            .sort((a: InlineBanner, b: InlineBanner) => a.config.position.index - b.config.position.index);

        const inlineBanners = allInlineBanners
            .filter(banner => banner.config.position.index >= pageOffset && banner.config.position.index < pageEnd);

        const productList: Product[] = [];

        let bannerIndex = 0, productIndex = 0, displayIndex = pageOffset;

        while (displayIndex < pageEnd) {
            if (bannerIndex < inlineBanners.length
                && inlineBanners[bannerIndex].config.position.index === displayIndex) {
                productList.push({ type: 'banner', value: [inlineBanners[bannerIndex].value] });
                bannerIndex++;
            } else if (productIndex < products.length) {
                productList.push({ ...products[productIndex], explain: { ...debug?.explain?.results[productIndex] } });
                productIndex++;
            }
            displayIndex++;
        }

        const isLastPage = pagination.currentPage === pagination.totalPages;
        if (isLastPage) {
            const remainingBanners = allInlineBanners.filter(banner => banner.config.position.index >= pageEnd);
            remainingBanners.forEach(banner => productList.push({ type: 'banner', value: [banner.value] }));
        }

        return productList;
    };

    const updatedSlots = merchandising?.slots?.map(slot => {
        const inlineBanners = [...(merchandising?.content?.['inline'] ?? [])]
            .sort((a: InlineBanner, b: InlineBanner) => a.config.position.index - b.config.position.index);

        const bannerCountMap = new Map();
        inlineBanners.forEach(({ config: { position: { slotIndex } } }: InlineBanner) => {
            bannerCountMap.set(slotIndex, (bannerCountMap.get(slotIndex) || 0) + 1);
        });

        let startPosition = slot.configuredPositions[0];
        const bannerCount = bannerCountMap.get(slot.index) || 0;
        const newLength = slot.configuredPositions.length + bannerCount;
        const maxPosition = Math.max(...inlineBanners.map(b => b.config.position.index), ...slot.configuredPositions);
        const positions = Array(maxPosition + 1).fill(null);
        inlineBanners.forEach(banner => {
            if (banner.config.position.slotIndex !== slot.index && banner.config.position.index <= startPosition) {
                positions[banner.config.position.index] = 'banner';
                startPosition++;
            }
        });

        return {
            ...slot,
            configuredPositions: Array.from({ length: newLength }, (_, i) => startPosition + i),
            renderedPositions: Array.from({ length: newLength }, (_, i) => startPosition + i),
        };
    }) || [];

    const slotGroups = updatedSlots.map(slot => slot.configuredPositions);
    const slotColors = updatedSlots.map(slot => slotVariationsColors[slot.index]);

    return (
        <Box flexGrow={1}>
            <ProductContainer>
                {updatedSlots.length > 0
                    && <GroupBorderOverlay
                        groups={slotGroups}
                        colors={slotColors}
                        tooltips={updatedSlots.map((slot, i) => (
                            <SlotChip key={i} slotColor={slotColors[i]}>
                                <SlotIndexBadge slotColor={slotColors[i]}>
                                    {slot.index + 1}
                                </SlotIndexBadge>
                                {slot.label}
                            </SlotChip>
                        ))}
                    />
                }
                {
                    computeProductListWithInlineBanners()?.map((item, index) => {
                        const product: Product = item;
                        const headerAction: { icon?: React.ReactNode, iconTitle?: string } = {};
                        if (merchandising?.elevated?.includes(product?.groupId)) {
                            headerAction.icon = <Icons.PushPin fontSize='small' />;
                            headerAction.iconTitle = translations.searchPreview!.merchandisingLabel;
                        }
                        else if (product?.explain?.intellisuggest) {
                            headerAction.icon = <Icons.ArrowUpward fontSize='small' />;
                            headerAction.iconTitle = translations.searchPreview!.intellisuggestLabel;
                        }
                        const isAdvanced = productCardSettings.view === 'advanced';
                        const productImageUrl = product?.matchedImageUrl || product?.thumbnailImageUrl;

                        if (product.type === 'banner') {
                            return (
                                <PreviewCardWrapper
                                    key={`inline-banner-${index}`}
                                    data-item-index={index + ((pagination.currentPage - 1) * pagination.perPage)}
                                >
                                    <PreviewCard
                                        header={{
                                            index: `${index + ((pagination.currentPage - 1) * pagination.perPage) + 1}`,
                                        }}
                                    >
                                        <Banners
                                            content={product.value ?? []}
                                            type='inline'
                                            isAdvanced={isAdvanced}
                                        />
                                    </PreviewCard>
                                </PreviewCardWrapper>
                            );
                        }
                        else {
                            return (
                                <PreviewCardWrapper
                                    key={`product-${index}`}
                                    data-item-index={index + ((pagination.currentPage - 1) * pagination.perPage)}
                                >
                                    <PreviewCard
                                        header={{
                                            index: `${index + ((pagination.currentPage - 1) * pagination.perPage) + 1}`,
                                            ...headerAction
                                        }}
                                        media={{
                                            title: product.name,
                                            image: `${productCardSettings.baseImageUrl}${productImageUrl}`
                                        }}
                                        isHybridSearch={product?.knnMatch}
                                        name={product.name}
                                        price={product.price && Number(product.price).toLocaleString(locale, {
                                            style: 'currency',
                                            currency: selectedWebsite.currencyCode || 'USD'
                                        })}
                                        url={convertRelativeUrlToAbsolute(product.url, selectedWebsite.domainName)}
                                        {...(isActiveRequest !== '' ? {
                                            match: {
                                                label: translations.searchPreview!.matchStrengthLabel,
                                                value: ((product.explain?.score?.score ?? 0) / (debug?.explain?.maxScore ?? 1)) * 100
                                            }
                                        } : {})}

                                        {...(isActiveRequest !== '' || [UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].some(role => orgLevelRoles?.includes(role)) ? {
                                            detailModal: {
                                                label: translations.searchPreview!.viewDetailsLabel,
                                                onClickHandler: () => appDispatch(toggleViewDetailModalAction(true, product))
                                            }
                                        } : {})}
                                    >

                                        {isAdvanced &&
                                            <>
                                                <Merchandising product={product} />
                                                <Intellisuggest product={product} />
                                                <ProductType product={product} />
                                                <DataEnrichment product={product} />
                                                <HardSorts product={product} />
                                                <SearchLogic product={product} />
                                                <Boosts product={product} />
                                                <Badges product={product} />
                                            </>
                                        }
                                        <SelectedFields product={product} />
                                    </PreviewCard>
                                </PreviewCardWrapper>
                            );
                        }
                    })
                }
            </ProductContainer>
        </Box>
    );
};

export default ProductList;
