import React from 'react';
import { isEmpty } from '@/utils/object';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Typography from '@/components/ui/common/elements/layout/Typography';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import { useAppSelector, useTranslation, RootState, useFields } from '@/store';
import ToolbarSourcesSkeleton from '@/components/ui/pages/search-preview/toolbar/content-drawer/sources/ToolbarSourcesSkeleton';
import { Wrapper, Section, SectionTitle, SectionContent, SectionTextBody, SectionSubHeaderBody, BoostBadge, SectionBodyContainer, SectionBody } from '@/components/ui/pages/search-preview/toolbar/content-drawer/sources/styles/ToolbarContent.style';

const SectionHeader = ({ title, url }: { title: string, url?: string }) => {
    return (
        <SectionTextBody>
            <EllipsisTooltip>{title}</EllipsisTooltip>
            {url && <Link href={url} target='_blank' showIcon={true} />}
        </SectionTextBody>
    );
};

const SectionSubHeader = ({ text, icon }: { text: string, icon?: React.ReactNode }) => {
    return (
        <SectionSubHeaderBody>
            <EllipsisTooltip>
                {text}
            </EllipsisTooltip>
            {icon}
        </SectionSubHeaderBody>
    );
};

const ToolbarContent = () => {
    const { translations } = useTranslation();
    const { previewProducts, isLoading } = useAppSelector((state: RootState) => state.searchPreviewState);
    const getCampaignTitle = ({ title, type }: { title: string, type: string }) => title ? title : type === 'global'
        ? translations.searchPreview!.globalCampaign : '';
    const campaignLinkBaseUrl = '/visual-merchandising/campaigns?edit=';
    const { fieldMapByKeyName, beaconBoostFields, fieldMapByKeyId } = useFields();

    const { merchandising, sorts } = previewProducts?.debug?.explain ?? {};
    const productHardSorts = sorts?.filter((sort) => sort.phase === 'pre-sort' || !sort.phase).flatMap(sort => sort.sorts).slice(0, 5);
    const productBoosts = sorts?.filter((sort) => sort.phase === 'post-sort' || !sort.phase).flatMap(sort => sort.sorts).filter(s => !s.direction).slice(0, 5);
    const productSorts = sorts?.filter((sort) => sort.phase === 'post-sort' || !sort.phase).flatMap(sort => sort.sorts).filter(s => s.direction).slice(0, 5);
    const productBanners = Object.keys(merchandising?.content ?? {}).filter(contentType => merchandising.content[contentType].id !== '');

    const sortsArr = [
        {
            fallBack: null,
            key: 'sourcesHardSortsTitle',
            sectionHeaderData: merchandising?.hardSorts,
            sectionContentData: productHardSorts,
        },
        {
            fallBack: <SectionHeader title='N/A' />,
            key: 'sourcesBoostsTitle',
            sectionHeaderData: merchandising?.boosts,
            sectionContentData: productBoosts,
        },
        {
            fallBack: <SectionHeader title='N/A' />,
            key: 'sourcesSortsTitle',
            sectionHeaderData: merchandising?.boosts,
            sectionContentData: productSorts,
        }
    ];

    const getRedirectionCampaignId = (campaignId: string) => {
        const experiment = previewProducts?.merchandising?.experiments?.find(e => e.campaignId === campaignId);
        if (experiment)
            return `${experiment.parentCampaignId}?variationId=${experiment.variationId}`;
        return campaignId;
    };

    const triggeredCampaign = previewProducts?.merchandising?.triggeredCampaigns?.find(campaign => campaign.type !== 'global');

    return (
        <ToolbarSourcesSkeleton loading={isLoading && isEmpty(previewProducts)}>
            <Wrapper>
                {/* HardSorts, Boosts, Sorts Section */}
                {React.Children.toArray(sortsArr.map(sortObj => {
                    const { fallBack, key, sectionHeaderData, sectionContentData } = sortObj;

                    if (!fallBack && !sectionHeaderData) return;

                    return (
                        <Section>
                            <SectionTitle>{translations.searchPreview![key]}</SectionTitle>
                            <SectionContent>
                                {sectionHeaderData && sectionContentData?.length > 0 ?
                                    <>
                                        <SectionHeader
                                            title={getCampaignTitle(sectionHeaderData)}
                                            url={campaignLinkBaseUrl + getRedirectionCampaignId(sectionHeaderData.id)}
                                        />
                                        {React.Children.toArray(sectionContentData.map((boost, i) => {
                                            const SortIcon = Icons[boost.direction === 'desc' ? 'OutlineSortDown' : 'OutlineSortUp'];
                                            const operand = (Array.isArray(boost.operand) ? boost.operand : [boost.operand]).join(', ');

                                            return (
                                                <SectionSubHeader
                                                    text={`${fieldMapByKeyId?.[fieldMapByKeyName?.[boost.field]]?.displayName || boost.field} ${!boost.direction && boost.operator ?
                                                        `${translations.searchPreview![`operator-${boost.operator}`]} ${operand}`
                                                        : ''}`
                                                    }
                                                    icon={boost.direction ?
                                                        <SortIcon />
                                                        : <BoostBadge isBeaconBoostRule={beaconBoostFields.includes(fieldMapByKeyName?.[boost.field])}>{i + 1}</BoostBadge>
                                                    }
                                                />
                                            );
                                        }))}
                                    </>
                                    : fallBack}
                            </SectionContent>
                        </Section>
                    );
                }))}

                {/* Pinned Product Section */}
                <Section>
                    <SectionTitle>{translations.searchPreview!.sourcesPinnedProductsTitle}</SectionTitle>
                    <SectionContent>
                        {!isEmpty(merchandising?.curate?.rank ?? {}) ?
                            <>
                                <>
                                    <SectionHeader
                                        title={getCampaignTitle(merchandising.curate.rank)}
                                        url={campaignLinkBaseUrl + getRedirectionCampaignId(merchandising.curate.rank.id)}
                                    />
                                    <SectionSubHeader
                                        text={`${merchandising.curate.rank.count + (merchandising?.curate?.add?.count ?? 0)} ${translations.searchPreview!.pinnedProductsText}`}
                                    />
                                </>
                                {
                                    previewProducts.hasUnpinningRules &&
                                    <SectionHeader
                                        title={translations.searchPreview!.unpinningRulesLabel}
                                        url={campaignLinkBaseUrl + getRedirectionCampaignId(merchandising.curate.rank.id)}
                                    />
                                }
                            </>
                            : <SectionHeader title='N/A' />}
                    </SectionContent>
                </Section>

                {/* Removed Product Section */}
                <Section>
                    <SectionTitle>{translations.searchPreview!.sourcesRemovedProductsTitle}</SectionTitle>
                    <SectionContent>
                        {merchandising?.remove ?
                            <>
                                <SectionHeader
                                    title={getCampaignTitle(merchandising.remove)}
                                    url={campaignLinkBaseUrl + getRedirectionCampaignId(merchandising.remove.id)}
                                />
                                <SectionSubHeader
                                    text={`${merchandising?.remove?.count} ${translations.searchPreview!.removedProductsText}`}
                                />
                            </>
                            : <SectionHeader title='N/A' />}
                    </SectionContent>
                </Section>

                {/* Banners Section */}
                <Section>
                    <SectionTitle>{translations.searchPreview!.sourcesBannersTitle}</SectionTitle>
                    <SectionContent>
                        {merchandising?.content && productBanners.length > 0 ?
                            React.Children.toArray(productBanners.map((contentType) => {
                                return (
                                    <SectionHeader
                                        title={
                                            `${translations.searchPreview![`bannerType-${contentType}`]}
                                        : ${getCampaignTitle(merchandising.content[contentType])}`
                                        }
                                        url={campaignLinkBaseUrl + getRedirectionCampaignId(merchandising.content[contentType].id)}
                                    />
                                );
                            }))
                            : <SectionHeader title='N/A' />
                        }
                    </SectionContent>
                </Section>

                {/* Slots Section */}
                <Section>
                    <SectionTitle>{translations.searchPreview!.sourcesSlotsTitle}</SectionTitle>
                    <SectionContent>
                        {previewProducts?.merchandising?.slots?.length > 0 ?
                            <>
                                {triggeredCampaign &&
                                    <SectionHeader
                                        title={getCampaignTitle(triggeredCampaign)}
                                        url={campaignLinkBaseUrl + getRedirectionCampaignId(triggeredCampaign.id)}
                                    />
                                }
                                <SectionBodyContainer>
                                    {previewProducts?.merchandising.slots.map((slot, index) => (
                                        <SectionBody key={index}>
                                            <Typography>
                                                {translations.searchPreview!.sourcesSlotLabel.replace('__position__', `${index + 1}`)}
                                            </Typography>
                                            <Typography>
                                                {slot.label}
                                            </Typography>
                                        </SectionBody>
                                    ))}
                                </SectionBodyContainer>
                            </>
                            : <SectionHeader title='N/A' />
                        }
                    </SectionContent>
                </Section>
            </Wrapper>
        </ToolbarSourcesSkeleton>
    );
};

export default ToolbarContent;
