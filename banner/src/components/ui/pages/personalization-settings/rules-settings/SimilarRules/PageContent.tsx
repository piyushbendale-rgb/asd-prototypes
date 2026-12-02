import theme from '@/components/theme';
import { Typography } from '@mui/material';
import { UserRole } from '@/enums/user-roles';
import { exportToCSV } from '@/utils/fileDownload';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Switch from '@/components/ui/common/elements/input/Switch';
import React, { ChangeEvent, /* useEffect, */ useState } from 'react';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { RootState, useAppDispatch, useAppSelector, /* useSelectedWebsite, */ useTranslation } from '@/store';
import SimilarRulesForm from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/SimilarRulesForm';
import PurgeRulesButton from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/PurgeRulesButton';
import ImportRulesButton from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/ImportRulesButton';
import SimilarProductsList from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/SimilarProductsList';
import { Container, Dialog, StyledIconButton, Header } from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/styles/Content.style';
import { /* getSimilarProductRulesAction, */ createOrUpdateUpsellFilterEnabledAction, setSimilarProductRulesFormAction } from '@/store/personalization-settings-similar-product-rules/action';

const PageContent: React.FC<{}> = () => {
    const { similarProductRules, upsellFilterEnabled, currentSelectedRule, formState } = useAppSelector((state: RootState) => state.personalizationSettingsSimilarProductRulesState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    // const selectedWebsite = useSelectedWebsite();
    const [isSavingUpsellFilter, setIsSavingUpsellFilter] = useState<boolean>(false);
    const [showExcludedInactive, setShowExcludedInactive] = useState<boolean>(true);

    // TODO: Re-enable this tab-level fetch when Similar Rules UI is fully decoupled from startup loading.
    // useEffect(() => {
    //     if (selectedWebsite.siteId) {
    //         appDispatch(getSimilarProductRulesAction());
    //     }
    // }, [appDispatch, selectedWebsite]);

    const handleSubmit = async (enabled: boolean) => {
        setIsSavingUpsellFilter(true);
        await appDispatch(createOrUpdateUpsellFilterEnabledAction(enabled));
        setIsSavingUpsellFilter(false);
    };

    const handleDownloadCsv = () => {
        const formattedData = (similarProductRules?.rules ?? []).map(rule => {
            return {
                SeedProductID: rule.seed,
                PinnedIDs: rule.boosted,
                BlockedIDs: rule.blocked
            };
        });
        exportToCSV(formattedData, 'SimilarProductRules');
    };

    const openCreateForm = () => appDispatch(setSimilarProductRulesFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => appDispatch(setSimilarProductRulesFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    const toggleShowExcludedInactive = () => setShowExcludedInactive(state => !state);

    return (
        <>
            <Header>
                <Box>
                    <Box>
                        <Typography>{translations.personalizationSettings!.similarRulesUpsellFilterTitle}</Typography>
                        <Tooltip
                            placement='right'
                            title={translations.personalizationSettings!.similarRulesUpsellFilterTooltip}
                        >
                            <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                        </Tooltip>
                    </Box>
                    <Typography>{translations.personalizationSettings!.similarRulesEnableUpsellFilterLabel}</Typography>
                </Box>
                <Box>
                    <Switch
                        labelPlacement='start'
                        id='upsellFilter'
                        checked={upsellFilterEnabled}
                        label={
                            upsellFilterEnabled
                                ? translations.personalizationSettings!.similarRulesEnableUpsellFilterEnabledLabel
                                : translations.personalizationSettings!.similarRulesEnableUpsellFilterDisabledLabel
                        }
                        onChange={(event: ChangeEvent<HTMLInputElement>) => {
                            handleSubmit(event.target.checked);
                        }}
                        isLoading={isSavingUpsellFilter}
                    />
                </Box>
            </Header>
            <Box sx={{ p: '16px 8px' }}>
                <Container>
                    <Box>
                        {translations.personalizationSettings!.similarRulesSimilarProductRulesLabel}
                        <Tooltip
                            placement='right'
                            title={translations.personalizationSettings!.similarRulesSimilarProductRulesTooltip}
                        >
                            <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                        </Tooltip>
                    </Box>
                    <Box>
                        <ImportRulesButton />
                        <Tooltip
                            placement='top'
                            title={translations.personalizationSettings!.exportTooltip}
                        >
                            <span>
                                <StyledIconButton
                                    disabled={(similarProductRules?.rules.length ?? 0) === 0}
                                    onClick={handleDownloadCsv}
                                >
                                    <Icons.FileDownloadOutlined />
                                </StyledIconButton>
                            </span>
                        </Tooltip>
                        <Tooltip
                            placement='top'
                            title={showExcludedInactive
                                ? translations.personalizationSettings!.hideExcludedInactiveTooltip
                                : translations.personalizationSettings!.showExcludedInactiveTooltip}
                            onClick={toggleShowExcludedInactive}
                        >
                            <span>
                                <StyledIconButton
                                    sx={{
                                        background: showExcludedInactive
                                            ? theme.palette.athos.custom07
                                            : theme.palette.athos.custom03,
                                        color: showExcludedInactive
                                            ? theme.palette.athos.custom10
                                            : '#fff'
                                    }}
                                    disabled={(similarProductRules?.rules.length ?? 0) === 0}
                                >
                                    {showExcludedInactive ? <Icons.VisibilityOffOutlined /> : <Icons.VisibilityOutlined />}
                                </StyledIconButton>
                            </span>
                        </Tooltip>
                        <SecuredRoleBasedAccess
                            orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                        >
                            <PurgeRulesButton />
                        </SecuredRoleBasedAccess>
                        <Button variant='contained' startIcon={<Icons.Add />} onClick={openCreateForm}>
                            {translations.personalizationSettings!.similarRulesAddNewRuleLabel}
                        </Button>
                    </Box>
                </Container>
                <SimilarProductsList showExcludedInactive={showExcludedInactive} />
            </Box>
            <Dialog
                open={formState.openDialog}
                onClose={closeForm}
                aria-hidden='false'
                title={currentSelectedRule
                    ? translations.personalizationSettings!.similarRulesEditSimilarRuleTitle
                    : translations.personalizationSettings!.similarRulesCreateSimilarRuleTitle
                }
            >
                <SimilarRulesForm />
            </Dialog>
        </>
    );
};

export default PageContent;
