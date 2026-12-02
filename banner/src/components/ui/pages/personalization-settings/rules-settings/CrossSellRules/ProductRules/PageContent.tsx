import theme from '@/components/theme';
import { Typography } from '@mui/material';
import { UserRole } from '@/enums/user-roles';
import { exportToCSV } from '@/utils/fileDownload';
import React, { /* useEffect, */ useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { RootState, useAppDispatch, useAppSelector, /* useSelectedWebsite, */ useTranslation } from '@/store';
import PurgeRulesButton from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/PurgeRulesButton';
import ProducttRulesForm from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/ProductRulesForm';
import ProducttRulesList from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/ProductRulesList';
import ImportRulesButton from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/ImportRulesButton';
import { /* getCrossSellProductRulesAction, */ setCrossSellProductRulesFormAction } from '@/store/personalization-settings-cross-sell-product-rules/action';
import { Container, Dialog, StyledIconButton, Header } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/styles/ProductRuleContent.style';

const PageContent: React.FC<{}> = () => {
    const { crossSellProductRules, currentSelectedRule, formState } = useAppSelector((state: RootState) => state.personalizationSettingsCrossSellProductRulesState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    // const selectedWebsite = useSelectedWebsite();
    const [showExcludedInactive, setShowExcludedInactive] = useState<boolean>(true);

    // TODO: Re-enable this tab-level fetch when Cross-sell Product Rules UI is fully decoupled from startup loading.
    // useEffect(() => {
    //     if (selectedWebsite.siteId) {
    //         appDispatch(getCrossSellProductRulesAction());
    //     }
    // }, [appDispatch, selectedWebsite]);

    const handleDownloadCsv = () => {
        const formattedData = (crossSellProductRules?.rules ?? []).map(rule => {
            return {
                SeedProductID: rule.seed,
                PinnedIDs: rule.boosted,
                BlockedIDs: rule.blocked
            };
        });
        exportToCSV(formattedData, 'CrossSellProductRules');
    };

    const openCreateForm = () => appDispatch(setCrossSellProductRulesFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => appDispatch(setCrossSellProductRulesFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    const toggleShowExcludedInactive = () => setShowExcludedInactive(state => !state);

    return (
        <>
            <Box sx={{ p: '16px 8px' }}>
                <Container>
                    <Header>
                        <Box>
                            <Typography>{translations.personalizationSettings!.crossSellRulesProductRulesTitle}</Typography>
                            <Tooltip
                                placement='right'
                                title={translations.personalizationSettings!.crossSellRulesProductRulesTooltip}
                            >
                                <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                            </Tooltip>
                        </Box>
                    </Header>
                    <Box>
                        <ImportRulesButton />
                        <Tooltip
                            placement='top'
                            title={translations.personalizationSettings!.exportTooltip}
                        >
                            <span>
                                <StyledIconButton
                                    disabled={(crossSellProductRules?.rules.length ?? 0) === 0}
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
                                    disabled={(crossSellProductRules?.rules.length ?? 0) === 0}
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
                            {translations.personalizationSettings!.crossSellRulesProductRulesNewRuleButton}
                        </Button>
                    </Box>
                </Container>
                <ProducttRulesList showExcludedInactive={showExcludedInactive} />
            </Box>
            <Dialog
                open={formState.openDialog}
                onClose={closeForm}
                aria-hidden='false'
                title={currentSelectedRule
                    ? translations.personalizationSettings!.crossSellRulesProductRulesFormEditRuleButtonLabel
                    : translations.personalizationSettings!.crossSellRulesProductRulesFormCreateRuleButtonLabel
                }
            >
                <ProducttRulesForm />
            </Dialog>
        </>
    );
};

export default PageContent;
