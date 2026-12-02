import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { RootState, useAppSelector, useTranslation } from '@/store';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/ToolbarContent';
import { DialogContainerBox, FormControl } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/TagForm.style';

const TagForm: React.FC<
    {
        isSaving: boolean;
        values: FormikValues;
        handleDialogClose: () => void;
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        resetForm: FormikHelpers<FormData>['resetForm'];
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        visibleTabs: string[]
    }
> = (
    {
        isSaving,
        values,
        handleDialogClose,
        errors,
        touched,
        resetForm,
        setFieldValue,
        setFieldTouched,
        visibleTabs
    }
) => {
        const { parentCampaignEditorState } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { translations } = useTranslation();
        const tags = values?.tags[0]?.tag || '';
        const globalTriggers = parentCampaignEditorState?.triggers[0]?.data;

        const handleClose = () => {
            resetForm();
            handleDialogClose();
        };

        const cleanedTags = (tag: string) => {
            if (values?.triggerType !== CampaignTriggerType.LANDING) {
                return tag?.includes('/') ? tag.split('/')[1] : tag;
            }
            return tag;
        };

        return (
            <>
                <DialogContainerBox>
                    <Box data-dialog="body">
                        <Box>
                            <FormControl>
                                <label htmlFor="tags[0].tag">
                                    {translations.campaignEditor!.contextPageSegmentModelTitleText}
                                </label>
                                <TextField
                                    size="small"
                                    id="tags[0].tag"
                                    name="tags[0].tag"
                                    value={cleanedTags(tags)}
                                    onChange={(e) => {
                                        const sanitizedValue = e.target.value.toLowerCase().replace(/[^a-zA-Z0-9]+/g, '-').replace(/-{2,}/g, '-');

                                        let formattedTag = parentCampaignEditorState?.triggerType !== CampaignTriggerType.LANDING
                                            ? `merch.segment/${sanitizedValue}`
                                            : sanitizedValue;

                                        if (e.target.value === '') formattedTag = '';

                                        setFieldValue('tags[0].tag', formattedTag);

                                    }}
                                    onKeyDown={() => setFieldTouched('tags[0].tag')}
                                    placeholder={translations.campaignEditor!.contextPageModelQueryPlaceholder}
                                    autoFocus={true}
                                    fullWidth
                                    variant="outlined"
                                    error={
                                        Boolean((errors?.tags?.[0] as FormikErrors<{ tag: string }>)?.tag) &&
                                        Boolean((touched?.tags?.[0] as FormikTouched<{ tag: string }>)?.tag)
                                    }
                                    helperText={<ErrorMessage name="tags[0].tag" />}
                                    data-automationtestid='page-segment-form-tag-textfield'
                                />
                            </FormControl>
                        </Box>
                    </Box>
                </DialogContainerBox>
                {/* Dialog Action */}
                <Box data-dialog="action">
                    <Button
                        disabled={isSaving}
                        variant="outlined"
                        onClick={handleClose}
                        data-automationtestid='form-discardbutton'
                    >
                        {translations.campaignEditor!.contextSearchDiscardButtonLabel}
                    </Button>
                    <SubmitButton
                        isSaving={isSaving}
                        data-automationtestid='form-savebutton'
                    >
                        {visibleTabs.includes('SEGMENT')
                            ? globalTriggers?.tags.length === 0
                                ? translations.campaignEditor!.contextPageCreateTagText
                                : translations.campaignEditor!.contextPageSaveTagText
                            : globalTriggers?.tags.length === 0
                                ? translations.campaignEditor!.contextNewSearchQueryDialogTitle
                                : translations.campaignEditor!.contextSearchContinueSaveButtonLabel}
                    </SubmitButton>
                </Box>
            </>
        );
    };

export default TagForm;
