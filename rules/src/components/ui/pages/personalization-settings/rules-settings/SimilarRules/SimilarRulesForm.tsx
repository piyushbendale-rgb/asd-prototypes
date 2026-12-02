import React, { useState } from 'react';
import cloneDeep from 'lodash/cloneDeep';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProductRule } from '@/models/PersonalizationSettings';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import FormHelperText from '@/components/ui/common/elements/form/FormHelperText';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import { SimilarProductRules } from '@/models/PersonalizationSettingsSimilarProductRules';
import ProductSelector from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/ProductSelector';
import { validationSchema } from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/validation-schema';
import SeedProductSelector from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/SeedProductSelector';
import { HelperTextBox, SubTitle } from '@/components/ui/pages/personalization-settings/rules-settings/SimilarRules/styles/SimilarRulesForm.style';
import { createOrUpdateSimilarProductRulesAction, getSimilarProductRulesAction, setSimilarProductRulesFormAction, setSimilarProductRulesTableStateAction } from '@/store/personalization-settings-similar-product-rules/action';

export type FormData = ProductRule;

const SimilarRulesForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [activeTabIndex, setActiveTabIndex] = useState<number>(0);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const { similarProductRules, formState, currentSelectedRule } = useAppSelector((state: RootState) => state.personalizationSettingsSimilarProductRulesState);
    const handleCloseForm = () => {
        appDispatch(setSimilarProductRulesFormAction({ type: 'CLOSE_FORM' }));
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            appDispatch(setSimilarProductRulesTableStateAction(formData.seed, null, null));
            if (formState.formType === 'create') {
                const baseSimilarProductRules: SimilarProductRules = similarProductRules ?? { version: 1, rules: [] };
                await appDispatch(createOrUpdateSimilarProductRulesAction({
                    ...baseSimilarProductRules,
                    rules: [
                        ...baseSimilarProductRules.rules,
                        {
                            seed: formData.seed,
                            blocked: formData.blocked,
                            boosted: formData.boosted
                        }
                    ]
                }));
            } else if (formState.formType === 'edit' && similarProductRules) {
                const editedIndex = similarProductRules.rules.findIndex(rule => rule.seed === currentSelectedRule);
                const clonedSimilarProductRules = cloneDeep(similarProductRules);
                if (editedIndex !== -1) {
                    clonedSimilarProductRules.rules[editedIndex] = {
                        seed: formData.seed,
                        blocked: formData.blocked,
                        boosted: formData.boosted
                    };
                }
                await appDispatch(createOrUpdateSimilarProductRulesAction(clonedSimilarProductRules));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getSimilarProductRulesAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };
    const selectedRule = similarProductRules?.rules.find(rule => rule.seed === currentSelectedRule);

    const initialValues: FormData = {
        seed: selectedRule?.seed ?? '',
        blocked: [...(selectedRule?.blocked ?? [])],
        boosted: [...(selectedRule?.boosted ?? [])]
    };

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => setActiveTabIndex(newValue);

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, similarProductRules?.rules ?? [], activeTabIndex, currentSelectedRule || '')}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setSimilarProductRulesFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setSimilarProductRulesFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.personalizationSettings!.discardSimilarRulesChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.personalizationSettings!.discardSimilarRulesChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.personalizationSettings!.discardSimilarRulesChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.personalizationSettings!.discardSimilarRulesChangesDialogDisagreeButtonText}
        >
            {({ touched, errors }) => {
                return (
                    <>
                        {/* Dialog Action */}
                        <Box data-dialog="body">
                            <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <SubTitle>
                                {translations.personalizationSettings!.similarRulesDialogSubtitle}
                            </SubTitle>
                            <Box>
                                <SeedProductSelector />
                                <ProductSelector activeTabIndex={activeTabIndex} handleTabChange={handleTabChange} />
                                <HelperTextBox>
                                    {touched.seed && errors.seed && <FormHelperText className='Mui-error'>{errors.seed}</FormHelperText>}
                                    {touched.boosted && activeTabIndex === 0 && errors.boosted && <FormHelperText className='Mui-error'>{errors.boosted}</FormHelperText>}
                                    {touched.blocked && activeTabIndex === 1 && errors.blocked && <FormHelperText className='Mui-error'>{errors.blocked}</FormHelperText>}
                                </HelperTextBox>
                            </Box>
                        </Box>
                        {/* Dialog Action */}
                        <Box data-dialog="action">
                            <Button
                                disabled={isSaving}
                                variant="outlined"
                                data-automationtestid='form-discardbutton'
                                onClick={() => {
                                    appDispatch(setSimilarProductRulesFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                                }}
                            >
                                {translations.personalizationSettings!.similarRulesDialogCancelButtonLabel}
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-savebutton'
                            >
                                <Box>
                                    {formState.formType === 'create'
                                        ? translations.personalizationSettings!.similarRulesDialogCreateRuleButtonLabel
                                        : translations.personalizationSettings!.similarRulesDialogEditRuleButtonLabel}
                                </Box>
                            </SubmitButton>
                        </Box>
                    </>
                );
            }}
        </DialogForm>
    );
};

export default SimilarRulesForm;
