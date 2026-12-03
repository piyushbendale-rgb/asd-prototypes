import { useRouter } from 'next/router';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FormikHelpers } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import { Banner, BannerContent, DEFAULT_INLINE_SIZE, SaveBanner } from '@/models/Banner';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import PageForm from '@/components/ui/common/page-form/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { createBannerAction, setFormAction, updateBannerAction } from '@/store/banners/action';
import { BannerFormData, fromStatus, toStatus, validationSchema } from '@/components/ui/pages/visual-promotions/banners/validation-schema';
import { Device } from '@/components/ui/pages/visual-promotions/banners/banner-page/types';
import ContentSection from '@/components/ui/pages/visual-promotions/banners/banner-page/ContentSection';
import PreviewPanel from '@/components/ui/pages/visual-promotions/banners/banner-page/PreviewPanel';
import DetailsSection from '@/components/ui/pages/visual-promotions/banners/banner-page/DetailsSection';
import CampaignsSection from '@/components/ui/pages/visual-promotions/banners/banner-page/CampaignsSection';
import { useBannerPage } from '@/components/ui/pages/visual-promotions/banners/banner-page/BannerPageContext';
import { Columns, MainColumn, SideColumn, SidePreview } from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/BannerPage.style';

export const BANNERS_PATH = '/visual-promotions/banners';

const emptyContent = (): BannerContent => ({
    type: 'image', src: '', href: '', alt: '', title: '', width: '', height: '', html: ''
});

// Add New Banner / Edit Banner as one page form (PageForm, as the data-source pages use), in three steps (the
// stepper under the header): Details (name, status, schedule, Where It Fits), Content (desktop, mobile) and
// Campaigns, one at a time in a 488px builder column on the left (Back / Next are in the stepper bar); the live preview fills
// the rest and stays in view. Cancel, Back, Next and Create / Save are in the stepper bar (BannerStepper,
// through BannerPageContext). Leaving with unsaved changes asks to discard
// them (PageForm). After a save it goes back to the list, which says what happened (?created= / ?updated=).
const BannerPageForm: React.FC<
    {
        banner: Banner | null;
        disabled?: boolean;
    }
> = (
    {
        banner,
        disabled = false
    }
) => {
        const router = useRouter();
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const t = translations.banners!;
        const { formState } = useAppSelector((state: RootState) => state.bannersState);
        const [isSaving, setIsSaving] = useState<boolean>(false);
        const [errors, setErrors] = useState<Array<string>>([]);
        const [device, setDevice] = useState<Device>('desktop');
        const [savedQuery, setSavedQuery] = useState<Record<string, string> | null>(null);
        const { formikRef, setStatus, step, setStep } = useBannerPage();
        const columnsRef = useRef<HTMLDivElement>(null);
        const [minHeight, setMinHeight] = useState<number>(0);

        // The builder and the grey preview run at least to the bottom of the window, from wherever the columns start.
        useLayoutEffect(() => {
            const measure = () => {
                const top = (columnsRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
                setMinHeight(Math.max(0, window.innerHeight - top));
            };
            measure();
            window.addEventListener('resize', measure);
            return () => window.removeEventListener('resize', measure);
        }, [errors.length]);

        // Start on Details each time the page opens.
        useEffect(() => {
            setStep('details');
        }, [setStep]);

        // Tell the stepper's buttons the form is here, and whether it's saving or blocked (the 50-banner limit).
        useEffect(() => {
            setStatus({ ready: true, isSaving, disabled });
        }, [setStatus, isSaving, disabled]);
        useEffect(() => () => setStatus({ ready: false, isSaving: false, disabled: false }), [setStatus]);

        const goToList = (query?: Record<string, string>) => router.push({ pathname: BANNERS_PATH, query });

        // Leave once the saved form has reset, so PageForm doesn't ask to discard what was just saved.
        useEffect(() => {
            if (savedQuery && !formState.edited) goToList(savedQuery);
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [savedQuery, formState.edited]);

        // The form state lives in the store; don't carry it to the next page.
        useEffect(() => () => {
            appDispatch(setFormAction({ type: 'CLOSE_FORM' }));
        }, [appDispatch]);

        const initialValues: BannerFormData = {
            name: banner?.name ?? '',
            // A new banner starts Enabled, as before Draft existed.
            status: banner ? toStatus(banner) : 'enabled',
            // One placement per banner (Where It Fits is single-choice).
            placements: banner?.placements.slice(0, 1) ?? [],
            inlineSize: banner?.inlineSize ?? DEFAULT_INLINE_SIZE,
            desktop: banner?.desktop ?? emptyContent(),
            hasMobile: Boolean(banner?.mobile),
            mobile: banner?.mobile ?? emptyContent(),
            campaigns: banner?.campaigns ?? [],
            startAt: banner?.startAt ?? null,
            endAt: banner?.endAt ?? null,
        };

        const handleSubmit = async ({ hasMobile, mobile, status, ...formData }: BannerFormData, { resetForm }: FormikHelpers<BannerFormData>) => {
            const saveBanner: SaveBanner = {
                ...formData,
                ...fromStatus(status),
                // Attached campaigns show the banner in its one placement.
                campaigns: formData.campaigns.map((c) => ({ ...c, placement: formData.placements[0] })),
                name: formData.name.trim(),
                mobile: hasMobile ? mobile : null,
            };
            try {
                setIsSaving(true);
                setErrors([]);
                if (banner) {
                    await appDispatch(updateBannerAction(banner.id, saveBanner));
                    setSavedQuery({ updated: String(banner.id) });
                } else {
                    const id = await appDispatch(createBannerAction(saveBanner));
                    setSavedQuery(id === null ? {} : { created: String(id) });
                }
                resetForm({ values: { hasMobile, mobile, status, ...formData } });
            } catch (error) {
                const { errorStringSet } = error as ProcessedError;
                setErrors(errorStringSet);
                setIsSaving(false);
            }
        };

        return (
            <PageForm
                innerRef={formikRef}
                initialValues={initialValues}
                validationSchema={() => validationSchema(translations)}
                onSubmit={handleSubmit}
                formEdited={(isChangeTracked) => {
                    setErrors([]);
                    appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
                }}
                DiscardConfirmationOpenDialog={formState.openDiscardDialog}
                DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
                DiscardConfirmationConfirmAction={() => appDispatch(setFormAction({ type: 'CLOSE_FORM' }))}
                DiscardConfirmationText={t.discardChangesDialogConfirmationText}
                DiscardConfirmationTitle={t.discardChangesDialogTitle}
                DiscardConfirmationAgreeText={t.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={t.discardChangesDialogDisagreeButtonText}
            >
                {({ errors: formErrors, values, touched, setFieldValue, setFieldTouched }) => {
                    const sectionProps = { values, errors: formErrors, touched, setFieldValue, setFieldTouched };
                    return (
                        <>
                            <ScrollToPosition shouldTrigger={errors.length > 0} />
                            <Columns ref={columnsRef} sx={{ minHeight }}>
                                <MainColumn wide={step === 'campaigns'}>
                                    {errors.length !== 0 && <Box sx={{ mb: '16px' }}><ErrorBanner messages={errors} /></Box>}
                                    {step === 'details' && <DetailsSection {...sectionProps} />}
                                    {step === 'content' && <ContentSection {...sectionProps} onDeviceChange={setDevice} />}
                                    {step === 'campaigns' && <CampaignsSection {...sectionProps} />}
                                </MainColumn>
                                <SideColumn>
                                    <SidePreview>
                                        <PreviewPanel values={values} device={device} onDeviceChange={setDevice} />
                                    </SidePreview>
                                </SideColumn>
                            </Columns>
                        </>
                    );
                }}
            </PageForm>
        );
    };

export default BannerPageForm;
