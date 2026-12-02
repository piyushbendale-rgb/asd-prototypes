import Link from 'next/link';
import { FormikProps } from 'formik';
import React, { useEffect, useRef, useState } from 'react';
import ArrowForwardIos from '@mui/icons-material/ArrowForwardIos';
import PageForm from '@/components/ui/common/page-form/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import { createOrUpdateGeneratorSettingsAction, getGeneratorSettingsAction, setFormAction } from '@/store/personalization-settings-generator-settings/action';
import { FormData, GeneratorSettingDefault } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/GeneratorForm';
import { validationSchema } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/validation-schema';
import RestoreDefaultButton from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/RestoreDefaultButton';
import { RULES_HOME_PATH } from '@/components/ui/pages/personalization-settings/similarity-settings/Index';
import HistoryCard from '@/components/ui/pages/personalization-settings/generator-settings/HistoryCard';
import QualityCard from '@/components/ui/pages/personalization-settings/generator-settings/QualityCard';
import MatchingCard from '@/components/ui/pages/personalization-settings/generator-settings/MatchingCard';
import { Breadcrumbs, Header, HeaderText, Page, SubTitle, Title } from '@/components/ui/pages/personalization-settings/rules-home/styles/Index.style';
import { Cards } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';
import { BreadcrumbLink, Content } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Index.style';

// PROTOTYPE: new page — Generator Settings, opened from the "Generator settings" sub-nav leaf. First built
// from Figma 132:2713; now laid out as the "split" reference (generator-settings-split.html), in the same card
// style as Similarity Settings: History (one slider per data source), Quality bar and What counts as similar,
// each with a sample preview. Reuses the console tab's store thunks, defaults, validation schema, Restore
// Default button, discard dialog and unsaved-changes save bar.

const toPayload = (data: FormData): FormData => ({
    settings: {
        minMax: {
            minCommon: data.settings.minMax.minCommon.toString(),
            minLikelihood: data.settings.minMax.minLikelihood.toString(),
        },
        recs: {
            salesMonths: data.settings.recs.salesMonths.toString(),
            clickStreamWeeks: data.settings.recs.clickStreamWeeks.toString(),
            searchWeeks: data.settings.recs.searchWeeks,
            numTopSearches: data.settings.recs.numTopSearches,
        },
        topSell: {
            rangeInDays: data.settings.topSell.rangeInDays.toString(),
            filterTopSellers: data.settings.topSell.filterTopSellers,
        },
        similar: { ...data.settings.similar },
    },
});

const GeneratorSettingsPage: React.FC = () => {
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { translations } = useTranslation();
    const t = translations.personalizationGeneratorSettings!;
    const ps = translations.personalizationSettings!;
    const { isLoading: isFeaturePermissionLoading } = useAppSelector((state: RootState) => state.featurePermissionsState);
    const { generatorSettings, formState } = useAppSelector((state: RootState) => state.personalizationSettingsGeneratorSettingsState);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [errors, setErrors] = useState<Array<string>>([]);
    const formRef = useRef<FormikProps<FormData>>(null);

    useEffect(() => {
        if (!selectedWebsite.siteId || isFeaturePermissionLoading) return;
        const load = async () => {
            await appDispatch(getGeneratorSettingsAction());
            setIsLoaded(true);
        };
        load();
    }, [appDispatch, selectedWebsite, isFeaturePermissionLoading]);

    const handleSubmit = async (data: FormData) => {
        setIsSaving(true);
        setErrors([]);
        try {
            await appDispatch(createOrUpdateGeneratorSettingsAction(toPayload(data)));
        } catch (error) {
            setErrors((error as ProcessedError).errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const saved = generatorSettings?.settings;
    const defaults = GeneratorSettingDefault.settings;
    const initialValues: FormData = {
        settings: {
            minMax: { ...defaults.minMax, ...saved?.minMax },
            recs: { ...defaults.recs, ...saved?.recs },
            topSell: { ...defaults.topSell, ...saved?.topSell },
            similar: { ...defaults.similar, ...saved?.similar },
        },
    };

    return (
        <Page>
            <Header data-automationtestid='page-header'>
                <HeaderText>
                    <Breadcrumbs>
                        <span>{t.breadcrumbRoot}</span>
                        <ArrowForwardIos />
                        <BreadcrumbLink component={Link} href={RULES_HOME_PATH} underline='hover' data-automationtestid='generator-settings-breadcrumb-rules'>
                            {t.breadcrumbParent}
                        </BreadcrumbLink>
                        <ArrowForwardIos />
                        <span>{t.breadcrumbCurrent}</span>
                    </Breadcrumbs>
                    <div>
                        <Title data-automationtestid='page-headerName'>{t.pageHeader}</Title>
                        <SubTitle data-automationtestid='page-subHeaderName'>{t.pageSubHeader}</SubTitle>
                    </div>
                </HeaderText>
                {/* Figma's empty header slot (118x37) holds the console's Restore Default action. */}
                {isLoaded && (
                    <RestoreDefaultButton
                        isSaving={isSaving}
                        handleSubmit={async (settings: FormData) => {
                            await handleSubmit(settings);
                            formRef.current?.resetForm({ values: settings });
                        }}
                    />
                )}
            </Header>
            <Content>
                {!isLoaded ? <PageSkeleton type={skeletonType.TAB_FORM_VIEW_SKELETON} loading></PageSkeleton> : (
                    <PageForm<FormData>
                        enableReinitialize
                        innerRef={formRef}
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
                        DiscardConfirmationTitle={ps.discardChangesGeneratorSettingsDialogTitle}
                        DiscardConfirmationText={ps.discardChangesGeneratorSettingsDialogConfirmationText}
                        DiscardConfirmationAgreeText={ps.discardChangesGeneratorSettingsDialogAgreeButtonText}
                        DiscardConfirmationDisagreeText={ps.discardChangesGeneratorSettingsDialogDisagreeButtonText}
                    >
                        {() => (
                            <>
                                <ScrollToPosition shouldTrigger={errors.length > 0} />
                                <FormActionSavebar
                                    discardButtonLabel={ps.generatorSettingsFormDiscardChangesButtonLabel}
                                    submitButtonLabel={ps.generatorSettingsFormSaveButtonLabel}
                                    message={ps.generatorSettingsFormActionSnackbarMessage}
                                    onDiscard={() => appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' }))}
                                    isSaving={isSaving}
                                    open={formState.edited}
                                />
                                <Cards>
                                    {errors.length !== 0 && <ErrorBanner messages={errors} />}
                                    <HistoryCard />
                                    <QualityCard />
                                    <MatchingCard />
                                </Cards>
                            </>
                        )}
                    </PageForm>
                )}
            </Content>
        </Page>
    );
};

export default GeneratorSettingsPage;
