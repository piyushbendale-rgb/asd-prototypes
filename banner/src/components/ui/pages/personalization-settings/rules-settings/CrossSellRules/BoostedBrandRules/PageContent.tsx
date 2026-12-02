import { Typography } from '@mui/material';
import { UserRole } from '@/enums/user-roles';
import React, { /* useEffect */ } from 'react';
import { exportToCSV } from '@/utils/fileDownload';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { RootState, useAppDispatch, useAppSelector, /* useSelectedWebsite, */ useTranslation } from '@/store';
import { /* getBrandRulesAction, */ setBoostedBrandsFormAction } from '@/store/personalization-settings-brand-rules/action';
import ImportRulesButton from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/ImportRulesButton';
import BrandRulesForm from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/BoostedBrandRulesForm';
import BrandRulesList from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/BoostedBrandRulesList';
import PurgeRulesDialogButton from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/PurgeRulesDialogButton';
import { Container, Dialog, StyledIconButton } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/styles/BoostedBrandRulesContent.style';

const PageContent: React.FC<{}> = () => {
    const { brandRules, boostedBrands } = useAppSelector((state: RootState) => state.personalizationSettingsBrandRulesState);
    const { currentSelectedRule, formState } = boostedBrands;
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    // const selectedWebsite = useSelectedWebsite();

    // TODO: Re-enable this tab-level fetch when Boosted Brand Rules UI is fully decoupled from startup loading.
    // useEffect(() => {
    //     if (selectedWebsite.siteId) {
    //         appDispatch(getBrandRulesAction());
    //     }
    // }, [appDispatch, selectedWebsite]);

    const handleDownloadCsv = () => {
        const formattedData = (brandRules?.rules ?? [])
            .filter(rule => rule.boosted.length > 0)
            .map(rule => {
                return {
                    SeedBrandID: rule.seed,
                    FeaturedIDs: rule.boosted.map(b => `${b.id}|${b.min}|${b.max}`)
                };
            });
        exportToCSV(formattedData, 'BrandRules');
    };


    const openCreateForm = () => appDispatch(setBoostedBrandsFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => appDispatch(setBoostedBrandsFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));

    return (
        <>
            <Box sx={{ p: '16px 8px' }}>
                <Container>
                    <Box>
                        <Typography>{translations.personalizationSettings!.crossSellRulesBrandRulesTitle}</Typography>
                        <Tooltip
                            placement='right'
                            title={translations.personalizationSettings!.crossSellRulesBrandRulesTooltip}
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
                                    disabled={(brandRules?.rules.filter(r => r.boosted.length > 0).length ?? 0) === 0}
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
                            {translations.personalizationSettings!.crossSellRulesBrandRulesNewRuleButton}
                        </Button>
                    </Box>
                </Container>
                <BrandRulesList />
            </Box>
            <Dialog
                open={formState.openDialog}
                onClose={closeForm}
                aria-hidden='false'
                title={currentSelectedRule
                    ? translations.personalizationSettings!.crossSellRulesBrandRulesFormEditTitle
                    : translations.personalizationSettings!.crossSellRulesBrandRulesFormCreateTitle
                }
            >
                <BrandRulesForm />
            </Dialog>
        </>
    );
};

export default PageContent;
