import { Campaign } from '@/models/Campaign';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ErrorMessage, FormikHelpers, FormikValues } from 'formik';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { HorizontalBanner, BannerContainer, CenterBannerContainer, EmptyBanner, ErrorContainer, ActiveBanner, FilledBanner, InlineBox, LeftBanner, NoInlineBanner, Title } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/BannerPlacementGrid.style';

const BannerPlacementGrid: React.FC<
    {
        setFieldValue: FormikHelpers<Campaign['contents'][0]>['setFieldValue'],
        values: FormikValues,
    }
> = (
    {
        setFieldValue,
        values,
    }
) => {
        const {
            childCampaignEditorFormState,
            allowedFeatures,
            currentCampaignIndex,
            parentCampaignEditorState,
            experimentLiveState
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const { translations } = useTranslation();

        const inlineBanners = currentCampaign?.contents
            .map((content) => ({ ...content, index: content.index }))
            .filter(content => content.placement === 'inline')
            .sort((a, b) => a.config.inlineIndex - b.config.inlineIndex);

        // Filled banners have content, available banners are active ones, and empty banners are unfilled.
        // For new banners, we use an empty inline banner (not active), since active banners need an index.
        // We slice(0, 4) to assign correct indexes during updates.
        // If an inline banner already exists, there's no active one, so we use an empty inline banner.
        const MAX_INLINE_BANNERS = 4;
        const filledBanners = inlineBanners.slice(0, MAX_INLINE_BANNERS).filter(banner => banner.index !== values.index);
        const activeBanners = inlineBanners.slice(0, MAX_INLINE_BANNERS).filter(banner => banner.index === values.index);
        const emptyInlineBannerIndexes = MAX_INLINE_BANNERS - inlineBanners.length;

        return (
            <Box>
                <Title>{translations.campaignEditor!.bannerFormPlacementGridTitle}</Title>
                <BannerContainer>
                    <HorizontalBanner
                        active={values?.placement === 'header'}
                        onClick={() => setFieldValue('placement', 'header')}
                    >
                        {translations.campaignEditor!.bannerPlacementPrimaryBannerLabel}
                    </HorizontalBanner>
                    <HorizontalBanner
                        active={values?.placement === 'banner'}
                        onClick={() => setFieldValue('placement', 'banner')}
                    >
                        {translations.campaignEditor!.bannerPlacementSecondaryBannerLabel}
                    </HorizontalBanner>
                    <CenterBannerContainer>
                        <LeftBanner
                            active={values?.placement === 'left'}
                            onClick={() => setFieldValue('placement', 'left')}
                        >
                            {translations.campaignEditor!.bannerPlacementLeftBannerLabel}
                        </LeftBanner>
                        <InlineBox>
                            {allowedFeatures['inline-content'] ?
                                <>
                                    {
                                        filledBanners.map((banner, index) => (
                                            <FilledBanner key={index}>
                                                Position {banner.config.inlineIndex + 1}
                                            </FilledBanner>
                                        ))
                                    }

                                    {
                                        activeBanners.map((banner, index) => (
                                            <ActiveBanner
                                                key={index}
                                                active={values.index === banner.index && values.placement === 'inline'}
                                                onClick={() => setFieldValue('placement', 'inline')}
                                            >
                                                {translations.campaignEditor!.bannerEmptyInlineBanner} {values.placement === 'inline' ? banner.config.inlineIndex + 1 : ''}
                                            </ActiveBanner>
                                        ))
                                    }
                                    {
                                        Array.from({ length: emptyInlineBannerIndexes }).map((_, index) => (
                                            <EmptyBanner
                                                key={index}
                                                available={index === 0 && activeBanners.length === 0}
                                                active={index === 0 && values.placement === 'inline' && activeBanners.length === 0}
                                                onClick={index === 0 && activeBanners.length === 0 ? () => setFieldValue('placement', 'inline') : undefined}
                                            >
                                                {index === 0 && activeBanners.length === 0 ? translations.campaignEditor!.bannerEmptyInlineBanner : ''}
                                            </EmptyBanner>
                                        ))
                                    }
                                </>
                                :
                                <NoInlineBanner>
                                    {translations.campaignEditor!.bannerInlineNotEnabled}
                                    <Tooltip title={translations.campaignEditor!.bannerInlineTooltip}>
                                        <Icons.InfoOutlined />
                                    </Tooltip>
                                </NoInlineBanner>
                            }
                        </InlineBox>
                    </CenterBannerContainer>
                    <HorizontalBanner
                        active={values?.placement === 'footer'}
                        onClick={() => setFieldValue('placement', 'footer')}
                    >
                        {translations.campaignEditor!.bannerPlacementFooterBannerLabel}
                    </HorizontalBanner>
                </BannerContainer>
                <ErrorContainer >
                    <ErrorMessage name={'placement'} />
                </ErrorContainer>
            </Box >
        );
    };

export default BannerPlacementGrid;
