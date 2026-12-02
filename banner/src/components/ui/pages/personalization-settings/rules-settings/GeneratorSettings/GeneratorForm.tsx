import React, { useState } from 'react';
import PageForm from '@/components/ui/common/page-form/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { GeneratorSettings } from '@/models/PersonalizationSettingsGeneratorSettings';
import ScrollToFormValidationError from '@/components/ui/common/scroll-to-form-validation-error/Index';
import RecsSettings from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/RecsSettings';
import MinMaxSettings from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/MinMaxSettings';
import TopSellSettings from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/TopSellSettings';
import SimilarSettings from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/SimilarSettings';
import { createOrUpdateGeneratorSettingsAction, setFormAction } from '@/store/personalization-settings-generator-settings/action';
import { validationSchema } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/validation-schema';
import RestoreDefaultButton from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/RestoreDefaultButton';
import { Heading, TopSection } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/styles/Content.style';

export type FormData = GeneratorSettings;

export const GeneratorSettingDefault: GeneratorSettings = {
    settings: {
        minMax: {
            minLikelihood: '3',
            minCommon: '2'
        },
        recs: {
            salesMonths: '18',
            clickStreamWeeks: '26',
            searchWeeks: 26,
            numTopSearches: 10000
        },
        topSell: {
            rangeInDays: '90',
            filterTopSellers: '0'
        },
        similar: {
            clickStreamRule: 'Att1',
            topSellerRule: 'Att1'
        }
    }
};

const GeneratorForm: React.FC<{}> = () => {
    const { generatorSettings, formState } = useAppSelector((state: RootState) => state.personalizationSettingsGeneratorSettingsState);
    const { translations } = useTranslation();
    const [dialogErrors, setDialogErrors] = useState<Array<string>>([]);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const appDispatch = useAppDispatch();

    const handleSubmit = async (data: FormData) => {
        try {
            setIsSaving(true);
            await appDispatch(createOrUpdateGeneratorSettingsAction({
                settings: {
                    minMax: {
                        minCommon: data.settings.minMax.minCommon.toString(),
                        minLikelihood: data.settings.minMax.minLikelihood.toString()
                    },
                    recs: {
                        clickStreamWeeks: data.settings.recs.clickStreamWeeks.toString(),
                        salesMonths: data.settings.recs.salesMonths.toString(),
                        searchWeeks: data.settings.recs.searchWeeks,
                        numTopSearches: data.settings.recs.numTopSearches
                    },
                    topSell: {
                        filterTopSellers: data.settings.topSell.filterTopSellers,
                        rangeInDays: data.settings.topSell.rangeInDays.toString()
                    },
                    similar: {
                        clickStreamRule: data.settings.similar.clickStreamRule,
                        topSellerRule: data.settings.similar.topSellerRule
                    }
                }
            }));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        }
        finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        settings: {
            minMax: {
                minCommon: generatorSettings?.settings.minMax.minCommon ?? '',
                minLikelihood: generatorSettings?.settings.minMax.minLikelihood ?? ''
            },
            recs: {
                clickStreamWeeks: generatorSettings?.settings.recs.clickStreamWeeks ?? '',
                salesMonths: generatorSettings?.settings.recs.salesMonths ?? '',
                searchWeeks: generatorSettings?.settings.recs.searchWeeks ?? GeneratorSettingDefault.settings.recs.searchWeeks,
                numTopSearches: generatorSettings?.settings.recs.numTopSearches ?? GeneratorSettingDefault.settings.recs.numTopSearches
            },
            topSell: {
                filterTopSellers: generatorSettings?.settings.topSell.filterTopSellers ?? '',
                rangeInDays: generatorSettings?.settings.topSell.rangeInDays ?? ''
            },
            similar: {
                clickStreamRule: generatorSettings?.settings.similar.clickStreamRule ?? '',
                topSellerRule: generatorSettings?.settings.similar.topSellerRule ?? ''
            }
        }
    };

    return (
        <PageForm
            enableReinitialize
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={() => validationSchema(translations)}
            formEdited={(isChangeTracked) => {
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={async () => {
                await appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                await appDispatch(setFormAction({ type: 'FORM_RESETED' }));
            }}
            DiscardConfirmationTitle={translations.personalizationSettings!.discardChangesGeneratorSettingsDialogTitle}
            DiscardConfirmationText={translations.personalizationSettings!.discardChangesGeneratorSettingsDialogConfirmationText}
            DiscardConfirmationAgreeText={translations.personalizationSettings!.discardChangesGeneratorSettingsDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.personalizationSettings!.discardChangesGeneratorSettingsDialogDisagreeButtonText}
        >
            {({ resetForm }) => (
                <>
                    <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                    {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                    <TopSection>
                        <ScrollToFormValidationError />
                        <FormActionSavebar
                            discardButtonLabel={translations.personalizationSettings!.generatorSettingsFormDiscardChangesButtonLabel}
                            submitButtonLabel={translations.personalizationSettings!.generatorSettingsFormSaveButtonLabel}
                            message={translations.personalizationSettings!.generatorSettingsFormActionSnackbarMessage}
                            onDiscard={() => {
                                appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' }));
                            }}
                            isSaving={isSaving}
                            open={formState.edited}
                        />
                        <RestoreDefaultButton isSaving={isSaving} handleSubmit={async (settings: GeneratorSettings) => {
                            await handleSubmit(settings);
                            resetForm();
                        }}
                        />
                    </TopSection>
                    <Heading>{translations.personalizationSettings!.generatorSettingsTitle}</Heading>
                    <MinMaxSettings />
                    <RecsSettings />
                    <TopSellSettings />
                    <SimilarSettings />
                </>
            )}
        </PageForm>
    );
};

export default GeneratorForm;
