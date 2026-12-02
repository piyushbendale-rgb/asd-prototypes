import React, { useMemo, useReducer } from 'react';
import { useLDClient } from 'launchdarkly-react-client-sdk';
import Box from '@/components/ui/common/elements/layout/Box';
import { useFeaturePermissions, useTranslation } from '@/store';
import Switch from '@/components/ui/common/elements/input/Switch';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { staticFeaturePermissions } from '@/components/ui/pages/website-settings/manage-features/constants';
import FeatureToggleDialog from '@/components/ui/pages/website-settings/manage-features/FeatureToggleDialog';
import { Divider, Link, LockOutlined, SectionItemContainer, SectionItemSubTitle, SectionItemTitle, SubSectionItemTitle } from '@/components/ui/pages/website-settings/manage-features/styles/Features.style';

type FeatureToggleState = {
    isDialogOpen: boolean;
    currentFeatureName: FeaturePermissionName | null;
};

type Action =
    | { type: 'OPEN_DIALOG'; payload: FeaturePermissionName }
    | { type: 'CLOSE_DIALOG' }
    | { type: 'RESET' };

const initialState: FeatureToggleState = {
    isDialogOpen: false,
    currentFeatureName: null,
};
function reducer(state: FeatureToggleState, action: Action): FeatureToggleState {
    switch (action.type) {
        case 'OPEN_DIALOG':
            return { ...state, isDialogOpen: true, currentFeatureName: action.payload };
        case 'CLOSE_DIALOG':
            return { ...state, isDialogOpen: false, currentFeatureName: null };
        case 'RESET':
        default:
            return initialState;
    }
}

const Feature = () => {
    const { translations } = useTranslation();
    const { featurePermissions } = useFeaturePermissions();
    const ldClient = useLDClient();

    const [state, dispatch] = useReducer(reducer, initialState);
    const closeDialog = () => dispatch({ type: 'CLOSE_DIALOG' });

    const restrictedInteractionFeatureIds = useMemo(() => {
        const isPersonalizationGeneratorEnabled = featurePermissions[FeaturePermissionName.PERSONALIZATION_GENERATOR] ?? false;
        const nestedItems = staticFeaturePermissions.personalizationAndRecommendations.items.slice(1).filter(item => item.isNestedItem);

        // If top personalization-generator feature is disabled, then user interaction is restricted for all next personalization features by default.
        if (!isPersonalizationGeneratorEnabled)
            return new Set(nestedItems.map(({ name }) => name));

        const isAnyNestedPersonalizationFeatureEnabled = nestedItems.some(({ name }) => featurePermissions[name]);

        // If any one feature for personalization (except top personalization-generator ) is enabled, then user interaction is restricted for top feature personalization generator  
        if (isAnyNestedPersonalizationFeatureEnabled)
            return new Set([FeaturePermissionName.PERSONALIZATION_GENERATOR]);

        return new Set();
    }, [featurePermissions]);

    return (
        <Box sx={{ pb: '60px' }}>
            {(Object.keys(staticFeaturePermissions)).map((featureSectionKey) => {
                const section = staticFeaturePermissions[featureSectionKey];
                const sectionName = translations.manageFeatures![section.name];
                //enable or disable feature based on feature flag present in launchdarkly. 
                if (section.featureFlag !== undefined && !ldClient?.variation(section.featureFlag, false)) return null;

                return (
                    <React.Fragment key={sectionName}>
                        <SectionItemTitle variant='h6' data-automationtestid={`section-title-${sectionName}`} >
                            {sectionName}
                        </SectionItemTitle>
                        {section.items.map(({ isNestedItem = false, featureFlag, ...sectionItem }) => {
                            //enable or disable feature based on feature flag present in launchdarkly.
                            const isLDFlagDisabled =
                                featureFlag !== undefined
                                && !ldClient?.variation(featureFlag, section.defaultFeatureFlagValue);

                            return (
                                <React.Fragment key={sectionItem.name}>
                                    <Divider />
                                    <SectionItemContainer isNestedItem={isNestedItem}>
                                        <Box>
                                            <Box>
                                                <SubSectionItemTitle
                                                    enabled={
                                                        (Boolean(featurePermissions[sectionItem.name]) && isLDFlagDisabled)
                                                        && (featurePermissions[sectionItem.name] ?? false)}
                                                    data-automationtestid={`sub-section-title-${sectionItem.name}`}>
                                                    {translations.manageFeatures![sectionItem.label]}
                                                </SubSectionItemTitle>
                                            </Box>
                                            <SectionItemSubTitle
                                                variant='body2'
                                                enabled={(Boolean(featurePermissions[sectionItem.name]) && isLDFlagDisabled)
                                                    && (featurePermissions[sectionItem.name] ?? false)}
                                                data-automationtestid={`sub-section-description-${sectionItem.name}`}>
                                                {FeaturePermissionName.MERCHANDISING_AB_TESTING === sectionItem.name ?
                                                    <ReplaceStringKeyword
                                                        inputText={translations.manageFeatures![sectionItem.description]}
                                                        searchText='__onboardingInstructionsFieldname__'>
                                                        <Link
                                                            href={translations.manageFeatures!.onboardingInstructionsUrl}
                                                            target='_blank'
                                                            label={translations.manageFeatures!.onboardingInstructionsField}
                                                            showIcon={true}
                                                            showUnderline={true}
                                                        />
                                                    </ReplaceStringKeyword>
                                                    : translations.manageFeatures![sectionItem.description]
                                                }
                                            </SectionItemSubTitle>
                                        </Box>
                                        <Tooltip
                                            title={
                                                (!Boolean(featurePermissions[sectionItem.name]) && isLDFlagDisabled)
                                                    ? translations.manageFeatures!.conversationalSearchDisabledTooltip
                                                    : (restrictedInteractionFeatureIds.has(sectionItem.name)
                                                        && (sectionItem.name === FeaturePermissionName.PERSONALIZATION_GENERATOR
                                                            ? translations.manageFeatures!.personalizationDeselectTooltip
                                                            : translations.manageFeatures!.personalizationEnableTooltip))}
                                            placement='top'
                                        >
                                            <Box>
                                                {restrictedInteractionFeatureIds.has(sectionItem.name)
                                                    && <LockOutlined />
                                                }
                                                <Switch
                                                    checked={featurePermissions[sectionItem.name] ?? false}
                                                    label={
                                                        featurePermissions[sectionItem.name]
                                                            ? translations.manageFeatures!.enabledLabel
                                                            : translations.manageFeatures!.disabledLabel
                                                    }
                                                    isLoading={state.currentFeatureName === sectionItem.name}
                                                    disabled={(!Boolean(featurePermissions[sectionItem.name]) && isLDFlagDisabled) || restrictedInteractionFeatureIds.has(sectionItem.name)}
                                                    data-automationtestid={`toggle-switch-${sectionItem.name}`}
                                                    onChange={() => dispatch({ type: 'OPEN_DIALOG', payload: sectionItem.name as FeaturePermissionName })}
                                                />
                                            </Box>
                                        </Tooltip>
                                    </SectionItemContainer>
                                </React.Fragment>
                            );
                        })}
                    </React.Fragment>
                );
            })}
            <FeatureToggleDialog
                name={
                    state.currentFeatureName
                    ?? FeaturePermissionName.ACCOUNT_MANAGER_BADGE
                }
                closeDialog={closeDialog}
                open={state.isDialogOpen}
            />
        </Box>
    );
};

export default Feature;
