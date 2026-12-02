import React from 'react';
import { Form, Formik } from 'formik';
import { Campaign } from '@/models/Campaign';
import Box from '@/components/ui/common/elements/layout/Box';
import { bannerDialogState } from '@/store/campaign-editor/slice';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import BannerPreview from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/BannerPreview';
import BannerTypeSelector from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/BannerTypeSelector';
import { validationSchema } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/validation-schema';
import { FormWrapper } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/BannerForm.style';
import BannerPlacementGrid from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/BannerPlacementGrid';
import { setBannerFormStateAction, setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';

type FormData = Campaign['contents'][0]

const BannerForm: React.FC<
    {
        currentBanner: bannerDialogState['currentBanner'];
    }
> = (
    {
        currentBanner
    }
) => {
        const {
            childCampaignEditorFormState,
            currentCampaignIndex,
            experimentLiveState,
            parentCampaignEditorState,
            bannerDialogState
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
        const slotPositionMap = currentCampaign?.slotPositionMap;

        const onClose = () => appDispatch(setBannerFormStateAction({ type: 'CLOSE_BANNER_FORM' }));

        const shiftPinProducts = (
            position: number,
            contents: Campaign['contents'],
            slots: Campaign['slots'],
            slotPositionMap: Campaign['slotPositionMap'],
            addedProducts: Campaign['addedProducts'],
            addedProductIdsToSlotIndexMap: Campaign['addedProductIdsToSlotIndexMap'],
        ) => {

            const result = [...addedProducts];
            const updatedAddedProductIdsToSlotIndexMap = { ...addedProductIdsToSlotIndexMap } as { [id: string]: number };
            const matchedAddedProductIndex = addedProducts.findIndex(p => p.position === position);

            if (matchedAddedProductIndex !== -1) {
                const bannerPositions = new Set(contents
                    .filter(content => content.placement === 'inline')
                    .map(b => b.config.inlineIndex));

                let updatedPosition = position + 1;
                while (bannerPositions.has(updatedPosition)) {
                    updatedPosition++;
                }

                const updatedSlotIndex = slotPositionMap?.[updatedPosition] !== undefined && slots?.[slotPositionMap?.[updatedPosition]]
                    ? slots?.[slotPositionMap?.[updatedPosition]]?.index : undefined;

                result[matchedAddedProductIndex] = {
                    id: result[matchedAddedProductIndex].id,
                    code: result[matchedAddedProductIndex].code,
                    position: updatedPosition,
                    ...(updatedSlotIndex !== undefined ? { slotIndex: updatedSlotIndex } : {}),
                };

                for (let i = 1; i < result.length; i++) {
                    if (result[i].position === result[i - 1].position) {
                        let updatedPosition = result[i - 1].position + 1;
                        while (bannerPositions.has(updatedPosition)) {
                            updatedPosition++;
                        }

                        const updatedSlotIndex = slotPositionMap?.[updatedPosition] !== undefined && slots?.[slotPositionMap?.[updatedPosition]]
                            ? slots?.[slotPositionMap?.[updatedPosition]]?.index : undefined;

                        result[i] = {
                            id: result[i].id,
                            code: result[i].code,
                            position: updatedPosition,
                            ...(updatedSlotIndex !== undefined ? { slotIndex: updatedSlotIndex } : {}),
                        };
                    }
                }

                result.forEach(p => {
                    updatedAddedProductIdsToSlotIndexMap[p.code] = slotPositionMap?.[p.position] ?? -1;
                });
            }

            if (experimentLiveState !== 'EMPTY') {
                appDispatch(setChildCampaignEditorFormAction('BANNERS', {
                    addedProducts: result,
                    contents: contents,
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    cursor: position + 1,
                }, true));
            } else {
                appDispatch(setParentCampaignEditorFormStateAction('BANNERS', {
                    addedProducts: result,
                    contents: contents,
                    addedProductIdsToSlotIndexMap: updatedAddedProductIdsToSlotIndexMap,
                    cursor: position + 1,
                }, true));
            }
        };

        const handleSubmit = async (formData: FormData) => {

            // Adjust inline index to match zero-based array indexing before saving to DB.
            // The frontend uses 1-based indexing for user input, so we subtract 1 to align with the DB format.
            if (formData.placement === 'inline') {
                formData.config.inlineIndex -= 1;
            }

            // Update slotIndex based on the banner's inline position.
            // If the banner is no longer inline, clear inlineIndex and slotIndex.
            // If it's inline but not inside a slot, remove slotIndex.
            if (
                formData.placement === 'inline' &&
                slotPositionMap?.[formData.config.inlineIndex] !== undefined
            ) {
                formData.config.slotIndex = slotPositionMap[formData.config.inlineIndex];
            } else if (formData.placement !== 'inline') {
                formData.config.inlineIndex = null;
                delete formData.config.slotIndex;
            } else {
                delete formData.config.slotIndex;
            }

            const existingContentIndex = currentCampaign?.contents.findIndex(
                content => {
                    const current = content as FormData;
                    return (
                        formData.index === current.index
                    );
                }
            );

            const updatedContents = existingContentIndex > -1
                ? currentCampaign?.contents.map((content, index) =>
                    index === existingContentIndex
                        ? { ...content, ...formData }
                        : content
                )
                : [...currentCampaign?.contents, formData];

            if (formData.placement === 'inline') {
                shiftPinProducts(
                    formData.config.inlineIndex,
                    updatedContents,
                    currentCampaign.slots,
                    currentCampaign.slotPositionMap,
                    currentCampaign.addedProducts,
                    currentCampaign.addedProductIdsToSlotIndexMap
                );
            }
            else {
                if (experimentLiveState !== 'EMPTY') {
                    appDispatch(setChildCampaignEditorFormAction('BANNERS', { contents: updatedContents }, true));
                } else {
                    appDispatch(setParentCampaignEditorFormStateAction('BANNERS', { contents: updatedContents }, true));
                }
            }

            onClose();
        };

        // If editing an existing banner, adjust the inline index from zero-based (DB) to one-based (Formik).
        const initialValues: FormData = currentBanner
            ? {
                ...currentBanner,
                config: {
                    ...currentBanner.config,
                    inlineIndex: currentBanner.placement === 'inline' && currentBanner.config.inlineIndex !== null
                        ? currentBanner.config.inlineIndex + 1
                        : null
                }
            }
            : {
                index: currentCampaign?.contents.length ?? 0,
                placement: '',
                config: {
                    inlineIndex: null
                },
                type: 'html',
                title: '',
                src: '',
                href: '',
                alt: '',
                width: '',
                height: '',
                html: ''
            };


        return (
            <Formik
                initialValues={initialValues}
                onSubmit={handleSubmit}
                enableReinitialize={true}
                validationSchema={validationSchema(translations, currentCampaign?.contents)}
            >
                {({ values, setFieldValue, setFieldTouched, errors, touched }) => {
                    return (
                        <Form data-automationtestid='form'>
                            <FormWrapper>
                                <Box>
                                    <BannerPlacementGrid
                                        values={values}
                                        setFieldValue={setFieldValue}
                                    />
                                    <BannerTypeSelector
                                        values={values}
                                        errors={errors}
                                        touched={touched}
                                        setFieldValue={setFieldValue}
                                        setFieldTouched={setFieldTouched}
                                    />
                                </Box>
                                <BannerPreview values={values} />
                            </FormWrapper>
                            <Box data-dialog="action">
                                <Button
                                    variant="outlined"
                                    onClick={onClose}
                                    data-automationtestid="form-discardbutton"
                                >
                                    {translations.campaignEditor!.bannerFormDiscardButton}
                                </Button>
                                <Button
                                    variant='contained'
                                    type='submit'
                                    data-automationtestid="form-savebutton"
                                >
                                    {
                                        bannerDialogState.formType === 'create'
                                            ? translations.campaignEditor!.bannerFormContinueButton
                                            : translations.campaignEditor!.bannerFormEditBannerButton
                                    }
                                </Button>
                            </Box>
                        </Form>
                    );
                }}
            </Formik>
        );
    };

export default BannerForm;
