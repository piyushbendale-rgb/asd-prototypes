import React from 'react';
import { isEmpty } from '@/utils/object';
import { Campaign } from '@/models/Campaign';
import Box from '@/components/ui/common/elements/layout/Box';
import { Formik, FormikErrors, FormikTouched } from 'formik';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { AutoSave } from '@/components/ui/common/auto-save/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import LockableWrapper from '@/components/ui/pages/visual-merchandising/campaign-editor/LockableWrapper';
import CopyWebsite from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/CopyWebsite';
import CampaignTitle from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/CampaignTitle';
import CampaignStatus from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/CampaignStatus';
import CampaignDelete from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/CampaignDelete';
import CampaignScenario from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/CampaignScenario';
import CampaignSchedule from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/CampaignSchedule';
import { validationSchema } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/validation-schema';
import { Actions } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/styles/ToolbarContent.style';
import { getCampaignConflictsAction, setCampaignEditorErrorStateAction, setParentCampaignEditorFormStateAction, setTabValidationStateAction } from '@/store/campaign-editor/action';

type FormData = Pick<Campaign, 'title' | 'enabled' | 'startAt' | 'endAt'>;

const ToolbarContent: React.FC<{}> = () => {
    const {
        parentCampaignEditorState,
        uiLockState,
        validateAllFields,
        campaignEditorErrorState
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const currentFormikErrors = campaignEditorErrorState[CampaignEditorSettingsTypes.CAMPAIGN];

    const handleErrors = (errors: FormikErrors<FormData>, touched: FormikTouched<FormData>) => {
        appDispatch(setTabValidationStateAction('campaign', !isEmpty(errors)));
        appDispatch(setCampaignEditorErrorStateAction({ sectionType: CampaignEditorSettingsTypes.CAMPAIGN, errors, touched }));
    };

    const handleSubmit = (formData: FormData) => {
        const title = formData.title.trim().replace(/\s+/g, ' ');
        const tagValue = title?.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '-').replace(/-{2,}/g, '-');

        const { triggerType, triggers = [] } = parentCampaignEditorState;

        const updatedCampaign: any = {
            title,
            startAt: formData.startAt,
            endAt: formData.endAt
        };

        // For a new landing campaign, ensure the first trigger has a title-derived tag if one is not already set.
        if (triggerType === CampaignTriggerType.LANDING && !parentCampaignEditorState.id) {
            updatedCampaign.triggers = triggers.map((trigger, index) =>
                index === 0
                    ? {
                        ...trigger,
                        data: {
                            ...trigger.data,
                            tags:
                                trigger.data?.tags && trigger.data.tags.length > 0
                                    ? trigger.data.tags
                                    : [{ tag: tagValue }]
                        },
                    }
                    : trigger
            );
        }


        appDispatch(setParentCampaignEditorFormStateAction('CAMPAIGN', updatedCampaign));

        // Conflict fetch rules:
        // 1) Fresh landing campaign: the tag is synced from title, so it may exist in updatedCampaign.
        // 2) Existing landing campaign: tag remains in parent state (tag removal is not allowed).
        // 3) Non-landing campaigns: always fetch conflicts.
        if (
            (
                triggerType === CampaignTriggerType.LANDING
                && (
                    updatedCampaign.triggers?.[0]?.data?.tags?.[0]?.tag?.length > 0
                    || parentCampaignEditorState.triggers?.[0]?.data?.tags?.[0]?.tag?.length > 0
                )
            ) || triggerType !== CampaignTriggerType.LANDING
        ) {
            appDispatch(getCampaignConflictsAction());
        }
    };


    const initialValues: FormData = {
        title: parentCampaignEditorState?.title,
        enabled: parentCampaignEditorState?.enabled,
        startAt: parentCampaignEditorState?.startAt,
        endAt: parentCampaignEditorState?.endAt
    };

    return (
        <LockableWrapper isLocked={uiLockState[CampaignEditorSettingsTypes.CAMPAIGN]}>
            <Formik
                onSubmit={() => { }}
                initialValues={initialValues}
                // TODO: Check and resolve this type error
                initialErrors={currentFormikErrors.errors as FormikErrors<FormData>}
                initialTouched={currentFormikErrors.touched as FormikTouched<FormData>}
                validationSchema={() => validationSchema(translations)}
            >
                {({ errors, values, touched, handleChange, setFieldTouched, setFieldValue }) => {
                    return (
                        <Box>
                            <CampaignTitle
                                values={values}
                                errors={errors}
                                touched={touched}
                                handleChange={handleChange}
                                setFieldTouched={setFieldTouched}
                            />
                            <CampaignSchedule
                                values={values}
                                errors={errors}
                                touched={touched}
                                handleChange={handleChange}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                            />
                            <CampaignScenario />
                            <CampaignStatus />
                            <AutoSave
                                handleSubmit={handleSubmit}
                                handleErrors={handleErrors}
                                validateAllFields={validateAllFields}
                                resetState={false}
                            />
                            <Actions>
                                <CopyWebsite />
                                <CampaignDelete />
                            </Actions>
                        </Box>
                    );
                }}
            </Formik>
        </LockableWrapper>
    );
};

export default ToolbarContent;
