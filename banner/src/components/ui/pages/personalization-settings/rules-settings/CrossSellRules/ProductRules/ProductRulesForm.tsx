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
import ProductSelector from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/ProductSelector';
import { validationSchema } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/validation-schema';
import SeedProductSelector from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/SeedProductSelector';
import { SubTitle, HelperTextBox } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/styles/ProductRulesForm.style';
import { createOrUpdateCrossSellProductRulesAction, getCrossSellProductRulesAction, setCrossSellProductRulesFormAction } from '@/store/personalization-settings-cross-sell-product-rules/action';

export type FormData = ProductRule;

const ProductRulesForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [activeTabIndex, setActiveTabIndex] = useState<number>(0);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const { crossSellProductRules, formState, currentSelectedRule } = useAppSelector((state: RootState) => state.personalizationSettingsCrossSellProductRulesState);
    const handleCloseForm = () => {
        appDispatch(setCrossSellProductRulesFormAction({ type: 'CLOSE_FORM' }));
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            if (formState.formType === 'create') {
                const baseCrossSellProductRules = crossSellProductRules ?? { version: 1, rules: [] };
                await appDispatch(createOrUpdateCrossSellProductRulesAction({
                    ...baseCrossSellProductRules,
                    rules: [
                        ...baseCrossSellProductRules.rules,
                        {
                            seed: formData.seed,
                            blocked: formData.blocked,
                            boosted: formData.boosted
                        }
                    ]
                }, formData.seed));
            } else if (formState.formType === 'edit' && crossSellProductRules) {
                const editedIndex = crossSellProductRules.rules.findIndex(rule => rule.seed === currentSelectedRule);
                const clonedCrossSellProductRules = cloneDeep(crossSellProductRules);
                if (editedIndex !== -1) {
                    clonedCrossSellProductRules.rules[editedIndex] = {
                        seed: formData.seed,
                        blocked: formData.blocked,
                        boosted: formData.boosted
                    };
                }
                await appDispatch(createOrUpdateCrossSellProductRulesAction(clonedCrossSellProductRules, formData.seed));
            }
            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getCrossSellProductRulesAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };
    const selectedRule = crossSellProductRules?.rules.find(rule => rule.seed === currentSelectedRule);

    const initialValues: FormData = {
        seed: selectedRule?.seed ?? '',
        blocked: [...(selectedRule?.blocked ?? [])],
        boosted: [...(selectedRule?.boosted ?? [])]
    };

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => setActiveTabIndex(newValue);

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations, crossSellProductRules?.rules ?? [], activeTabIndex, currentSelectedRule || '')}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setCrossSellProductRulesFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setCrossSellProductRulesFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.personalizationSettings!.crossSellRulesDiscardRulesProductChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.personalizationSettings!.crossSellRulesDiscardRulesProductChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.personalizationSettings!.crossSellRulesDiscardRulesProductChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.personalizationSettings!.crossSellRulesDiscardRulesProductChangesDialogDisagreeButtonText}
        >
            {({ touched, errors }) => {
                return (
                    <>
                        <Box data-dialog="body">
                            <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                            {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                            <SubTitle>
                                {translations.personalizationSettings!.crossSellRulesProductRulesFormSubTitle}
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
                        <Box data-dialog="action">
                            <Button
                                disabled={isSaving}
                                variant="outlined"
                                onClick={() => {
                                    appDispatch(setCrossSellProductRulesFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                                }}
                                data-automationtestid='form-discardbutton'
                            >
                                {translations.personalizationSettings!.crossSellRulesProductRulesFormCancelButtonLabel}
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                data-automationtestid='form-savebutton'
                            >
                                <Box>
                                    {formState.formType === 'create'
                                        ? translations.personalizationSettings!.crossSellRulesProductRulesFormCreateRuleButtonLabel
                                        : translations.personalizationSettings!.crossSellRulesProductRulesFormEditRuleButtonLabel}
                                </Box>
                            </SubmitButton>
                        </Box>
                    </>
                );
            }}
        </DialogForm>
    );
};

export default ProductRulesForm;
