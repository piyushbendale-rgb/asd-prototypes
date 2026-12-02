// PROTOTYPE: new — the count / status badge at the end of a sub-nav leaf (navlist `adornment` field).
import React, { useEffect } from 'react';
import { NavigationItem } from '@/models/Navigation';
import Icons from '@/components/ui/common/elements/Icons';
import { getSystemStatusAction } from '@/store/boost-admin/action';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { getBoostRulesAction } from '@/store/personalization-settings-boost-rules/action';
import { getBrandRulesAction } from '@/store/personalization-settings-brand-rules/action';
import { getCategoryRulesAction } from '@/store/personalization-settings-category-rules/action';
import { getExcludedRulesAction } from '@/store/personalization-settings-global-exclusions/action';
import { getContextualGroupsAction } from '@/store/personalization-settings-contextual-groupings/action';
import { getSimilarProductRulesAction } from '@/store/personalization-settings-similar-product-rules/action';
import { getCrossSellProductRulesAction } from '@/store/personalization-settings-cross-sell-product-rules/action';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { useRuleCounts } from '@/components/ui/pages/personalization-settings/rules-home/useRuleCounts';
import { Count, StatusBadge } from '@/components/ui/application/nav/styles/LeafAdornment.style';

// Total of every rule list on the Recommendation Rules home. Loads the lists if this page hasn't.
const RuleCount: React.FC = () => {
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const counts = Object.values(useRuleCounts());
    const isLoaded = counts.every((count) => count !== undefined);

    useEffect(() => {
        if (isLoaded || !selectedWebsite.siteId) return;
        appDispatch(getExcludedRulesAction());
        appDispatch(getBoostRulesAction());
        appDispatch(getContextualGroupsAction());
        appDispatch(getBrandRulesAction());
        appDispatch(getSimilarProductRulesAction());
        appDispatch(getCrossSellProductRulesAction());
        appDispatch(getCategoryRulesAction());
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [appDispatch, selectedWebsite.siteId]);

    if (!isLoaded) return null;
    const total = counts.reduce<number>((sum, count) => sum + (count ?? 0), 0);
    return <Count data-automationtestid='nav-rules-count'>{total.toLocaleString('en-US')}</Count>;
};

// Red "!" when recommendation updates are paused or have failed; nothing when they are healthy.
const UpdateStatus: React.FC = () => {
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { translations } = useTranslation();
    const { generatorStatusValues, status: { systemStatus } } = useAppSelector((state: RootState) => state.boostAdminState);
    const status = systemStatus?.status;

    useEffect(() => {
        if (status || !selectedWebsite.siteId) return;
        appDispatch(getSystemStatusAction());
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [appDispatch, selectedWebsite.siteId]);

    const needsAttention = status === generatorStatusValues.UPDATES_PAUSED || Boolean(status?.includes('Failed'));
    if (!needsAttention) return null;
    const label = translations.personalizationSettings?.[`currentStatus_${status}`] ?? status;

    return (
        <Tooltip title={label} placement='right'>
            <StatusBadge role='img' aria-label={label} data-automationtestid='nav-recommendation-updates-status'>
                <Icons.PriorityHigh />
            </StatusBadge>
        </Tooltip>
    );
};

export const LeafAdornment: React.FC<{ kind: NonNullable<NavigationItem['adornment']> }> = ({ kind }) => (
    kind === 'personalizationRuleCount' ? <RuleCount /> : <UpdateStatus />
);
