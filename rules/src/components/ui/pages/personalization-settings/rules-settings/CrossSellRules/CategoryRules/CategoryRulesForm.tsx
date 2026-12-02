import React, { useState } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { CategoryRule } from '@/models/PersonalizationSettingsCategoryRules';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import CategorySelector from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/CategorySelector';
import { validationSchema } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/validation-schema';
import SeedCategorySelector from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/SeedCategorySelector';
import { createOrUpdateCategoryRulesAction, getCategoryRulesAction, setCategoryRulesFormAction } from '@/store/personalization-settings-category-rules/action';
import { HelperTextBox, SubTitle } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/styles/CategoryRulesForm.style';

export type FormData = CategoryRule;

const CategoryRulesForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [activeTabIndex, setActiveTabIndex] = useState<number>(0);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const { categoryRules, formState, currentSelectedRule } = useAppSelector((state: RootState) => state.personalizationSettingsCategoryRulesState);
    const handleCloseForm = () => appDispatch(setCategoryRulesFormAction({ type: 'CLOSE_FORM' }));

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            if (formState.formType === 'create') {
                const baseCategoryRules = categoryRules ?? { version: 2, rules: [] };
                await appDispatch(createOrUpdateCategoryRulesAction({
                    ...baseCategoryRules,
                    rules: [
                        ...baseCategoryRules.rules,
                        {
                            seed: formData.seed,
                            blocked: formData.blocked,
                            boosted: formData.boosted
                        }
                    ]
                }, formData.seed));
            } else if (formState.formType === 'edit' && categoryRules) {
                const editedIndex = categoryRules.rules.findIndex(rule => rule.seed === currentSelectedRule);
                const clonedCategoryRules = cloneDeep(categoryRules);
                if (editedIndex !== -1) {
                    clonedCategoryRules.rules[editedIndex] = {
                        seed: formData.seed,
                        blocked: formData.blocked,
                        boosted: formData.boosted
                    };
                }
                await appDispatch(createOrUpdateCategoryRulesAction(clonedCategoryRules, formData.seed));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getCategoryRulesAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };
    const selectedRule = categoryRules?.rules.find(rule => rule.seed === currentSelectedRule);

    const initialValues: FormData = {
        seed: selectedRule?.seed ?? '',
        blocked: [...(selectedRule?.blocked ?? [])],
        boosted: [...(selectedRule?.boosted ?? [])]
    };

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => setActiveTabIndex(newValue);

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, categoryRules?.rules ?? [], currentSelectedRule || '', activeTabIndex)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setCategoryRulesFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setCategoryRulesFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.personalizationSettings!.crossSellRulesDiscardRulesCategoryChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.personalizationSettings!.crossSellRulesDiscardRulesCategoryChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.personalizationSettings!.crossSellRulesDiscardRulesCategoryChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.personalizationSettings!.crossSellRulesDiscardRulesCategoryChangesDialogDisagreeButtonText}
        >
            {({ touched, errors }) => {
                return (
                    <>
                        <Box data-dialog="body">
                            <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <SubTitle>
                                {translations.personalizationSettings!.crossSellRulesCategoryRulesFormSubTitle}
                            </SubTitle>
                            <Box>
                                <SeedCategorySelector />

                                <CategorySelector activeTabIndex={activeTabIndex} handleTabChange={handleTabChange} />

                                <HelperTextBox>
                                    {touched.seed && errors.seed && <FormHelperText className='Mui-error'>{errors.seed}</FormHelperText>}
                                    {touched.boosted && activeTabIndex === 0 && errors.boosted && <FormHelperText className='Mui-error'>{errors.boosted as string}</FormHelperText>}
                                    {touched.blocked && activeTabIndex === 1 && errors.blocked && <FormHelperText className='Mui-error'>{errors.blocked}</FormHelperText>}
                                </HelperTextBox>
                            </Box>
                        </Box>
                        <Box data-dialog="action">
                            <Button
                                disabled={isSaving}
                                variant="outlined"
                                onClick={() => appDispatch(setCategoryRulesFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }))}
                                data-automationtestid='form-discardbutton'
                            >
                                {translations.personalizationSettings!.crossSellRulesCategoryRulesFormCancelButtonLabel}
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-savebutton'
                            >
                                <Box>
                                    {formState.formType === 'create'
                                        ? translations.personalizationSettings!.crossSellRulesCategoryRulesFormCreateRuleButtonLabel
                                        : translations.personalizationSettings!.crossSellRulesCategoryRulesFormEditRuleButtonLabel}
                                </Box>
                            </SubmitButton>
                        </Box>
                    </>
                );
            }}
        </DialogForm>
    );
};

export default CategoryRulesForm;
