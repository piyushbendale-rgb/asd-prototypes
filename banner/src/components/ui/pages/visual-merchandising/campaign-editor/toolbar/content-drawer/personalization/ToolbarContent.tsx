import React from 'react';
import { Formik } from 'formik';
import { Campaign } from '@/models/Campaign';
import Switch from '@/components/ui/common/elements/input/Switch';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import LockableWrapper from '@/components/ui/pages/visual-merchandising/campaign-editor/LockableWrapper';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import { Section, SectionTitle, Note } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/personalization/styles/ToolbarContent.style';

type FormData = Pick<Campaign, 'personalized'>;

const ToolbarContent: React.FC<{}> = () => {
    const {
        uiLockState,
        experimentLiveState,
        currentCampaignIndex,
        parentCampaignEditorState,
        childCampaignEditorFormState
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();

    const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;

    const handleSubmit = ({ personalized }: FormData) => {
        if (experimentLiveState !== 'EMPTY') {
            appDispatch(setChildCampaignEditorFormAction('PERSONALIZATION', { personalized }));
        } else {
            appDispatch(setParentCampaignEditorFormStateAction('PERSONALIZATION', { personalized }));
        }
    };

    const initialValues: FormData = {
        personalized: currentCampaign?.personalized,
    };

    return (
        <LockableWrapper isLocked={uiLockState[CampaignEditorSettingsTypes.PERSONALIZATION]}>
            <Formik
                onSubmit={handleSubmit}
                initialValues={initialValues}
                enableReinitialize={true}
            >
                {({ values, setFieldValue, submitForm }) => {
                    return (
                        <>
                            <Section>
                                <SectionTitle>
                                    {translations.campaignEditor!.campaignTurnOffPersonalizationLabel}
                                </SectionTitle>
                                <Switch
                                    name="personalized"
                                    disabled={uiLockState[CampaignEditorSettingsTypes.PERSONALIZATION] ?? false}
                                    onChange={(event: any) => {
                                        setFieldValue('personalized', event.target.checked);
                                        submitForm();
                                    }}
                                    checked={values?.personalized}
                                    labelPlacement="start"
                                    label={
                                        values?.personalized
                                            ? translations.campaignEditor!.campaignTurnOffPersonalizationEnabled
                                            : translations.campaignEditor!.campaignTurnOffPersonalizationDisabled
                                    }
                                />
                            </Section>
                            {
                                values?.personalized
                                && <Note>
                                    <Typography>{translations.campaignEditor!.personalizationNoteText}</Typography>
                                </Note>
                            }
                        </>
                    );
                }}
            </Formik>
        </LockableWrapper>
    );
};

export default ToolbarContent;
