import cloneDeep from 'lodash/cloneDeep';
import React, { /* useEffect, */ useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { openSnackbarAction } from '@/store/snackbar/action';
import { ProcessedError } from '@/store/responseHandling/action';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { ContextualGroupRule } from '@/models/PersonalizationSettingsContextualGroupings';
import { RootState, useAppDispatch, useAppSelector, /* useSelectedWebsite, */ useTranslation } from '@/store';
import ContextualGroupsList from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/ContextualGroupsList';
import ContextualGroupsForm from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/ContextualGroupsForm';
import { Dialog, Section } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/styles/PageContent.style';
import { /* getContextualGroupsAction, */ setFormAction, createOrUpdateContextualGroupingsAction } from '@/store/personalization-settings-contextual-groupings/action';

const PageContent: React.FC<{}> = () => {
    const {
        contextualGroupings,
        currentSelectedGlobalContextualGroup,
        globalContextualGroupsFormState
    } = useAppSelector((state: RootState) => state.personalizationSettingsContextualGroupingsState);
    // const selectedWebsite = useSelectedWebsite();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isDeleting, setIsDeleting] = useState(false);
    const [deleteRuleSelected, setDeleteRuleSelected] = useState<{ groupIndex: number } & ContextualGroupRule | null>(null);

    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeForm = () => appDispatch(setFormAction({
        type: globalContextualGroupsFormState.edited
            ? 'OPEN_DISCARD_DIALOG' :
            'CLOSE_FORM'
    }));

    const handleDelete = async () => {
        if (!deleteRuleSelected || !contextualGroupings) return;

        try {
            setIsDeleting(true);
            const ruleGroups = cloneDeep(contextualGroupings.ruleGroups);
            const group = ruleGroups[deleteRuleSelected.groupIndex];
            const ruleIndex = group.findIndex(rule => rule.name === deleteRuleSelected.name);

            if (ruleIndex !== -1) {
                group.splice(ruleIndex, 1);
                if (group.length === 0) ruleGroups.splice(deleteRuleSelected.groupIndex, 1);
                await appDispatch(createOrUpdateContextualGroupingsAction({ ...contextualGroupings, ruleGroups }));
            }
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
        } finally {
            setIsDeleting(false);
            setDeleteRuleSelected(null);
        }
    };

    // TODO: Re-enable this tab-level fetch when Contextual Groups UI is fully decoupled from startup loading.
    // useEffect(() => {
    //     if (selectedWebsite.siteId) {
    //         appDispatch(getContextualGroupsAction());
    //     }
    // }, [appDispatch, selectedWebsite]);

    return (
        <>
            <Section>
                <Box>
                    <Typography>{translations.personalizationSettings!.globalRulesContextualGroupsTitle}</Typography>
                    <Button variant='contained' startIcon={<Icons.Add />} onClick={openCreateForm}>
                        {translations.personalizationSettings!.globalRulesContextualGroupsNewRuleButtonLabel}
                    </Button>
                </Box>
                <ContextualGroupsList onDelete={(groupIndex, rule) => setDeleteRuleSelected({ groupIndex, ...rule })} />
            </Section>
            <Dialog
                open={globalContextualGroupsFormState.openDialog}
                onClose={closeForm}
                aria-hidden='false'
                title={currentSelectedGlobalContextualGroup
                    ? translations.personalizationSettings!.globalRulesContextualGroupsFormEditTitle
                    : translations.personalizationSettings!.globalRulesContextualGroupsFormCreateTitle
                }
            >
                <ContextualGroupsForm />
            </Dialog>
            <DeleteDialog
                loading={isDeleting}
                openDialog={deleteRuleSelected !== null}
                handleClose={() => setDeleteRuleSelected(null)}
                handleAction={handleDelete}
                title={translations.personalizationSettings!.globalContextualGroupsDeleteDialogTitle}
                disagreeText={translations.personalizationSettings!.globalContextualGroupsDeleteCancelLabel}
                agreeText={translations.personalizationSettings!.globalContextualGroupsDeleteDialogActionButtonDeleteLabel}
                confirmationText={translations.personalizationSettings!.globalContextualGroupsDeleteDialogConfirmationText}
            />
        </>
    );
};

export default PageContent;
