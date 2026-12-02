import React, { useEffect } from 'react';
import { getWindowItem } from '@/store/windowStore';
import CopiedCampaignsList from '@/components/ui/pages/data-sync/CopiedCampaignsList';
import { Title } from '@/components/ui/pages/data-sync/styles/CopiedCampaignsContent.style';
import { getCopyCampaignJobDetailsAction } from '@/store/campaign-editor/copy-campaign-action';
import CopiedCampaignEmptyList from '@/components/ui/pages/data-sync/CopiedCampaignsEmptyList';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';

const CopiedCampaignsContent: React.FC = () => {
  const appDispatch = useAppDispatch();
  const { translations } = useTranslation();
  const selectedWebsite = useSelectedWebsite();
  const { isLoading } = useAppSelector((state: RootState) => state.campaignEditorState);
  const copyCampaignJobSummaryDetails = getWindowItem('copyCampaignJobSummaryDetails') || [];

  useEffect(() => {
    if (selectedWebsite.siteId) {
      appDispatch(getCopyCampaignJobDetailsAction());
    }
  }, [selectedWebsite.siteId, appDispatch]);

  return (
    <PageSkeleton loading={isLoading} type={skeletonType.TABLE_SKELETON} >
      <>
        <Title>{translations.dataSync!.copiedCampaignsTabLabel}</Title>
        {
          copyCampaignJobSummaryDetails.length > 0
            ? <CopiedCampaignsList />
            : <CopiedCampaignEmptyList />
        }
      </>
    </PageSkeleton>
  );
};

export default CopiedCampaignsContent;
