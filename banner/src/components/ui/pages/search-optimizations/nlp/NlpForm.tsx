import { ErrorMessage } from 'formik';
import { Field } from '@/models/Field';
import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import DialogCard from '@/components/ui/common/dialog-card/Index';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import SearchConfigurationType from '@/enums/search-configuration-type';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { CardSubtitle } from '@/components/ui/common/dialog-card/styles/Index.style';
import { validationSchema } from '@/components/ui/pages/search-optimizations/nlp/validation-schema';
import { useAppDispatch, useFeeds, useFields, useSearchConfigurations, useTranslation } from '@/store';
import { descriptionFeildsBySupportedPlatform, fieldTypes } from '@/components/ui/pages/search-optimizations/nlp/constants';
import { CardsContainer, Container, DialogBody, FormControl } from '@/components/ui/pages/search-optimizations/nlp/styles/NlpForm.style';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction, setFormAction } from '@/store/search-configurations/action';
//TODO: Below FormData should be SearchConfiguration model
type FormData = {
    selectedField: { label: string, id: string } | null;
    selectedCardIndex: number | null;
};

const getSelectedCardIndex = (fields: number[], fieldMapByKeyId: { [fieldId: number]: Field }, format: string) => {
    const nlpField = descriptionFeildsBySupportedPlatform[format];
    const isFieldsIncludeNlpField = fields.some((fieldId) => fieldMapByKeyId[fieldId].key === nlpField);
    const selectedCardIndex = Number(!nlpField || !isFieldsIncludeNlpField);
    return selectedCardIndex || null;
};

const NlpForm: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { fields, fieldMapByKeyId } = useFields();
    const firstFeed = useFeeds().firstFeed;
    const { formState } = useSearchConfigurations();
    const filteredFields = fields.filter((fieldId) => fieldTypes.includes(fieldMapByKeyId[fieldId].type));
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);

    const handleCloseForm = () => appDispatch(setFormAction({ type: 'CLOSE_FORM' }));

    const handleSubmit = async (formData?: FormData) => {
        try {
            setIsSaving(true);

            const configurations: Array<SearchConfiguration> = [
                {
                    feedId: firstFeed?.id ?? 0,
                    type: SearchConfigurationType.INDEX,
                    name: SearchConfigurationName.NLP_V1_SUMMARIZATION_ENABLED,
                    value: '1'
                },
                {
                    feedId: firstFeed?.id ?? 0,
                    type: SearchConfigurationType.INDEX,
                    name: SearchConfigurationName.NLP_V1_SUMMARIZATION_INPUT_FIELD,
                    value: formData?.selectedField?.id ?? descriptionFeildsBySupportedPlatform[firstFeed?.format as string] ?? ''
                }
            ];

            await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations, translations.nlp!.enableFormNlpSnackbarEnabledLabel));

            handleCloseForm();
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getSearchConfigurationsAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        selectedField: null,
        selectedCardIndex: getSelectedCardIndex(filteredFields, fieldMapByKeyId, firstFeed?.format ?? '')
    };

    return (
        <DialogForm
            initialValues={initialValues}
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.nlp!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.nlp!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.nlp!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.nlp!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, setFieldValue, setFieldTouched }) => (
                <>
                    {/* Dialog Body */}
                    <DialogBody data-dialog='body'>
                        <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                        {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                        <Container>
                            <Typography data-automationtestid='form-body-title'>
                                {values.selectedCardIndex === 1
                                    ? translations.nlp!.enableFormCustomFieldSelectionBodyText
                                    : translations.nlp!.enableFormDefaultSelectionBodyText}
                            </Typography>

                            {/* Card Selection */}
                            {values.selectedCardIndex !== 1 ?
                                <CardsContainer>
                                    <DialogCard
                                        sx={{ width: '50%' }}
                                        isSelected={values.selectedCardIndex === 0}
                                        onClick={() => { setFieldValue('selectedCardIndex', 0); }}
                                        data-automationtestid='form-enable-card'
                                        header={{
                                            title: translations.nlp!.enableFormDefaultSelectionTitle,
                                            action: <Icons.SparkleSecondaryMain />
                                        }}
                                    >
                                        <CardSubtitle data-automationtestid='form-enable-card-subtitle'>
                                            {translations.nlp!.enableFormDefaultSelectionSubitle}
                                        </CardSubtitle>
                                    </DialogCard>
                                    <DialogCard
                                        sx={{ width: '50%' }}
                                        onClick={() => { setFieldValue('selectedCardIndex', 1); }}
                                        data-automationtestid='form-customfield-card'
                                        header={{
                                            title: translations.nlp!.enableFormCustomFieldSelectionTitle
                                        }}
                                    >
                                        <CardSubtitle data-automationtestid='form-enable-customfield-card-subtitle'>
                                            {translations.nlp!.enableFormCustomFieldSelectionSubtitle}
                                        </CardSubtitle>
                                    </DialogCard>
                                </CardsContainer>
                                :
                                <FormControl>
                                    <label htmlFor="selectedField">
                                        {translations.nlp!.enableFormFieldLabel}
                                    </label>
                                    <Autocomplete
                                        options={filteredFields.map((fieldId) => ({
                                            label: fieldMapByKeyId[fieldId].name,
                                            id: fieldMapByKeyId[fieldId].key
                                        }))}
                                        value={values.selectedField}
                                        onChange={async (_, value: any) => {
                                            await setFieldValue('selectedField', value);
                                            if (!value) {
                                                setFieldTouched('selectedField', true);
                                            }
                                        }}
                                        isOptionEqualToValue={(option, value) => {
                                            return option.label === value.label && option.id === value.id;
                                        }}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                fullWidth
                                                size='small'
                                                name='selectedField'
                                                variant='outlined'
                                                value={values.selectedField}
                                                error={touched.selectedField && Boolean(errors?.selectedField ?? false)}
                                                placeholder={translations.nlp!.enableFormSelectFieldLabel}
                                                helperText={<ErrorMessage name={'selectedField'} />}
                                                data-automationtestid='form-selectfield'
                                            />
                                        )}
                                    />
                                </FormControl>
                            }
                        </Container>
                    </DialogBody>
                    {/* Dialog Action */}
                    <Box data-dialog="action">
                        <Button
                            disabled={isSaving}
                            variant="outlined"
                            onClick={() => appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }))}
                            data-automationtestid="form-discardbutton"
                        >
                            {translations.nlp!.enableFormDiscardButtonLabel}
                        </Button>
                        <SubmitButton
                            isSaving={values.selectedCardIndex === null ? false : isSaving}
                            data-automationtestid='form-enablebutton'
                            disabled={values.selectedCardIndex === null}
                        >
                            <Box>{translations.nlp!.enableFormEnableNlpButtonLabel}</Box>
                        </SubmitButton>
                    </Box>
                </>
            )}
        </DialogForm>
    );
};

export default NlpForm;
