import { UserRole } from '@/enums/user-roles';
import React, { /* useEffect */ } from 'react';
import { exportToCSV } from '@/utils/fileDownload';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation, /* useSelectedWebsite */ } from '@/store';
import { /* getBrandRulesAction, */ setBlockedBrandsFormAction } from '@/store/personalization-settings-brand-rules/action';
import BlockedBrandsForm from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/BlockedBrandsForm';
import BlockedBrandsList from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/BlockedBrandsList';
import ImportRulesButton from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/ImportRulesButton';
import PurgeRulesDialogButton from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/PurgeRulesDialogButton';
import { Container, Dialog, StyledIconButton } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/styles/BlockedBrandsContent.style';

const PageContent: React.FC<{}> = () => {
    const { brandRules, blockedBrands } = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState);
    const { currentSelectedRule, formState } = blockedBrands;
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    // const selectedWebsite = useSelectedWebsite();

    // TODO: Re-enable this tab-level fetch when Blocked Brand Rules UI is fully decoupled from startup loading.
    // useEffect(() => {
    //     if (selectedWebsite.siteId) {
    //         appDispatch(getBrandRulesAction());
    //     }
    // }, [appDispatch, selectedWebsite]);

    const handleDownloadCsv = () => {
        const formattedData = (brandRules?.rules ?? [])
            .filter(rule => rule.blocked.length > 0)
            .map(rule => {
                return {
                    SeedBrandID: rule.seed,
                    BlockedIDs: rule.blocked
                };
            });
        exportToCSV(formattedData, 'BlockedBrandRules');
    };

    const openCreateForm = () => appDispatch(setBlockedBrandsFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => appDispatch(setBlockedBrandsFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));

    return (
        <Box>
            <Box sx={{ p: '16px 8px' }}>
                <Container>
                    <Box>
                        <Typography>{translations.personalizationSettings!.globalRulesBlockedBrandsTitle}</Typography>
                    </Box>
                    <Box>
                        <ImportRulesButton />
                        <Tooltip
                            placement='top'
                            title={translations.personalizationSettings!.exportTooltip}
                        >
                            <span>
                                <StyledIconButton
                                    disabled={(brandRules?.rules.filter(r => r.blocked.length > 0).length ?? 0) === 0}
                                    onClick={handleDownloadCsv}
                                >
                                    <Icons.FileDownloadOutlined />
                                </StyledIconButton>
                            </span>
                        </Tooltip>
                        <SecuredRoleBasedAccess
                            orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                        >
                            <PurgeRulesDialogButton />
                        </SecuredRoleBasedAccess>
                        <Button variant='contained' startIcon={<Icons.Add />} onClick={openCreateForm}>
                            {translations.personalizationSettings!.crossSellRulesCategoryRulesNewRuleButton}
                        </Button>
                    </Box>
                </Container>
                <BlockedBrandsList />
            </Box>
            <Dialog
                open={formState.openDialog}
                onClose={closeForm}
                aria-hidden='false'
                title={currentSelectedRule
                    ? translations.personalizationSettings!.globalRulesBlockedBrandsFormEditTitle
                    : translations.personalizationSettings!.globalRulesBlockedBrandsFormCreateTitle
                }
            >
                <BlockedBrandsForm />
            </Dialog>
        </Box>
    );
};

export default PageContent;
