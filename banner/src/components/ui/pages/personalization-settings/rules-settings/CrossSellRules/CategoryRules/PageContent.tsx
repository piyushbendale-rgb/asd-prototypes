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
import { /* getCategoryRulesAction, */ setCategoryRulesFormAction } from '@/store/personalization-settings-category-rules/action';
import CategoryRulesForm from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/CategoryRulesForm';
import CategoryRulesList from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/CategoryRulesList';
import ImportRulesButton from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/ImportRulesButton';
import PurgeRulesDialogButton from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/PurgeRulesDialogButton';
import { Container, Dialog, StyledIconButton } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/styles/CategoryRuleContent.style';

const PageContent: React.FC<{}> = () => {
    const { categoryRules, currentSelectedRule, formState } = useAppSelector((state: RootState) => state.personalizationSettingsCategoryRulesState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    // const selectedWebsite = useSelectedWebsite();

    // TODO: Re-enable this tab-level fetch when Category Rules UI is fully decoupled from startup loading.
    // useEffect(() => {
    //     if (selectedWebsite.siteId) {
    //         appDispatch(getCategoryRulesAction());
    //     }
    // }, [appDispatch, selectedWebsite]);

    const handleDownloadCsv = () => {
        const formattedData = (categoryRules?.rules ?? []).map(rule => {
            return {
                SeedCategoryID: rule.seed,
                FeaturedIDs: rule.boosted.map(b => `${b.id}|${b.min}|${b.max}`),
                BlockedIDs: rule.blocked
            };
        });
        exportToCSV(formattedData, 'CategoryRules');
    };

    const openCreateForm = () => appDispatch(setCategoryRulesFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => appDispatch(setCategoryRulesFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));

    return (
        <>
            <Box sx={{ p: '16px 8px' }}>
                <Container>
                    <Box>
                        <Typography>{translations.personalizationSettings!.crossSellRulesCategoryRulesTitle}</Typography>
                        <Tooltip
                            placement='right'
                            title={translations.personalizationSettings!.crossSellRulesCategoryRulesTooltip}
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
                                    disabled={(categoryRules?.rules.length ?? 0) === 0}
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
                <CategoryRulesList />
            </Box>
            <Dialog
                open={formState.openDialog}
                onClose={closeForm}
                aria-hidden='false'
                title={currentSelectedRule
                    ? translations.personalizationSettings!.crossSellRulesCategoryRulesFormEditTitle
                    : translations.personalizationSettings!.crossSellRulesCategoryRulesFormCreateTitle
                }
            >
                <CategoryRulesForm />
            </Dialog>
        </>
    );
};

export default PageContent;
