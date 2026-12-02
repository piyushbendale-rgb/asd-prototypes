// import { useEffect } from 'react';
import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { useAppDispatch, /* useSelectedWebsite, */ RootState, useAppSelector, useTranslation } from '@/store';
import { /* getBoostRulesAction, */ setFormAction } from '@/store/personalization-settings-boost-rules/action';
import BoostedRulesList from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BoostedProducts/BoostedRulesList';
import BoostedRulesForm from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BoostedProducts/BoostedRulesForm';
import { Dialog, Section } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BoostedProducts/styles/PageContent.style';

const PageContent: React.FC<{}> = () => {
    const { currentSelectedRule, formState } = useAppSelector((state: RootState) => state.personalizationSettingsBoostRulesState);
    // const selectedWebsite = useSelectedWebsite();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));

    // TODO: Re-enable this tab-level fetch when Boost Rules UI is fully decoupled from startup loading.
    // useEffect(() => {
    //     if (selectedWebsite.siteId) {
    //         appDispatch(getBoostRulesAction());
    //     }
    // }, [appDispatch, selectedWebsite]);

    return (
        <>
            <Section>
                <Box>
                    <Typography>{translations.personalizationSettings!.globalRulesBoostedProductsTitle}</Typography>
                    <Button variant='contained' startIcon={<Icons.Add />} onClick={openCreateForm}>
                        {translations.personalizationSettings!.globalRulesBoostedProductsNewRuleButtonLabel}
                    </Button>
                </Box>
                <BoostedRulesList />
            </Section>
            <Dialog
                open={formState.openDialog}
                onClose={closeForm}
                aria-hidden='false'
                title={currentSelectedRule
                    ? translations.personalizationSettings!.globalRulesBoostedProductsFormEditTitle
                    : translations.personalizationSettings!.globalRulesBoostedProductsFormCreateTitle
                }
            >
                <BoostedRulesForm />
            </Dialog>
        </>
    );
};

export default PageContent;
