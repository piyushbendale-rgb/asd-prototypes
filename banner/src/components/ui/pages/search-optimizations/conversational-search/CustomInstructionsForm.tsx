import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { UserRole } from '@/enums/user-roles';
import Box from '@/components/ui/common/elements/layout/Box';
import PageForm from '@/components/ui/common/page-form/Index';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import { setFormAction } from '@/store/conversational-search/action';
import TextField from '@/components/ui/common/elements/input/TextField';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { useTranslation, useAppDispatch, useAppSelector, RootState, useFeeds, useSearchConfigurations, useUserOrgRoles } from '@/store';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction } from '@/store/search-configurations/action';
import { customInstructionsValidationSchema } from '@/components/ui/pages/search-optimizations/conversational-search/validation-schema';
import { Container, Section, FormControl, TabButton, SectionContent } from '@/components/ui/pages/search-optimizations/conversational-search/styles/CustomInstructionsForm.style';

export type FormData = {
    globalInstructions: string;
    productQA: string;
    comparison: string;
    search: string;
    inspiration: string;
    imageSearch: string;
};

const INSTRUCTION_MAX_LENGTH = 256;

const CustomInstructionsForm: React.FC = () => {
    const appDispatch = useAppDispatch();
    const orgLevelRoles = useUserOrgRoles();
    const firstFeed = useFeeds().firstFeed;
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const { searchConfigurations } = useSearchConfigurations();
    const { formState } = useAppSelector((state: RootState) => state.conversationalSearchState);

    const customInstructions = searchConfigurations?.[SearchConfigurationName.CONVERSATIONAL_SEARCH_CUSTOM_INSTRUCTIONS];

    const parsedInstructions = customInstructions?.value
        ? JSON.parse(customInstructions.value)
        : {};

    const initialValues: FormData = {
        globalInstructions: parsedInstructions.globalInstructions ?? '',
        productQA: parsedInstructions.productQA ?? '',
        comparison: parsedInstructions.comparison ?? '',
        search: parsedInstructions.search ?? '',
        inspiration: parsedInstructions.inspiration ?? '',
        imageSearch: parsedInstructions.imageSearch ?? ''
    };

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const instructionsFinal = {
                globalInstructions: formData.globalInstructions,
                productQA: formData.productQA,
                comparison: formData.comparison,
                search: formData.search,
                inspiration: formData.inspiration,
                imageSearch: formData.imageSearch,
            };
            const configurations: Array<SearchConfiguration> = [
                {
                    name: SearchConfigurationName.CONVERSATIONAL_SEARCH_CUSTOM_INSTRUCTIONS,
                    value: JSON.stringify(instructionsFinal),
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed?.id ?? 0
                }
            ];
            await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            await appDispatch(getSearchConfigurationsAction());
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <Container>
            <Box>
                <Typography>{translations.conversationalSearch!.customInstructionsTitle}</Typography>
                <Typography>{translations.conversationalSearch!.customInstructionsSubTitle}</Typography>
            </Box>
            <PageForm
                enableReinitialize
                initialValues={initialValues}
                onSubmit={handleSubmit}
                validationSchema={customInstructionsValidationSchema(translations)}
                formEdited={(isChangeTracked) => {
                    appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
                }}
                DiscardConfirmationOpenDialog={formState.openDiscardDialog}
                DiscardConfirmationCancelAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    formState?.discardDialogConfirmationResolver?.(false);
                }}
                DiscardConfirmationConfirmAction={() => {
                    appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                    formState?.discardDialogConfirmationResolver?.(true);
                    appDispatch(setFormAction({ type: 'FORM_RESETED' }));
                }}
                DiscardConfirmationTitle={translations.conversationalSearch!.discardCustomInstructionsChangesDialogTitle}
                DiscardConfirmationText={translations.conversationalSearch!.discardChangesDialogConfirmationText}
                DiscardConfirmationAgreeText={translations.conversationalSearch!.discardChangesDialogAgreeButtonText}
                DiscardConfirmationDisagreeText={translations.conversationalSearch!.discardChangesDialogDisagreeButtonText}
            >
                {({ errors, values, touched, handleChange, setFieldTouched }) => {
                    return (
                        <>
                            {orgLevelRoles?.some(role => [UserRole.ROLE_DEVELOPER].includes(role))
                                && <FormActionSavebar
                                    discardButtonLabel={translations.conversationalSearch!.createFormDiscardChangesButtonLabel}
                                    submitButtonLabel={translations.conversationalSearch!.createFormSaveChangesButtonLabel}
                                    message={translations.conversationalSearch!.createFormActionSnackbarMessage}
                                    onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                                    isSaving={isSaving}
                                    open={formState.edited}
                                />
                            }
                            <Section>
                                <TabButton>{translations.conversationalSearch!.globalInstructionsButtonLabel}</TabButton>
                                <SectionContent>
                                    <FormControl>
                                        <Typography>{translations.conversationalSearch!.instructionPrompt}</Typography>
                                        <TextField
                                            fullWidth
                                            multiline
                                            rows={6}
                                            id='globalInstructions'
                                            name='globalInstructions'
                                            variant='outlined'
                                            value={values.globalInstructions}
                                            onChange={handleChange}
                                            onKeyDown={() => setFieldTouched('globalInstructions')}
                                            placeholder={translations.conversationalSearch!.instructionPlaceholder}
                                            error={(errors.globalInstructions && touched.globalInstructions) || false}
                                            helperText={
                                                <>
                                                    <span>{`${values.globalInstructions.length}/${INSTRUCTION_MAX_LENGTH}`}</span>
                                                    <span><ErrorMessage name='globalInstructions' /></span>
                                                </>
                                            }
                                        />
                                    </FormControl>
                                </SectionContent>
                            </Section>
                            <Section>
                                <TabButton>{translations.conversationalSearch!.productQAButtonLabel}</TabButton>
                                <SectionContent>
                                    <FormControl>
                                        <Typography>{translations.conversationalSearch!.instructionPrompt}</Typography>
                                        <TextField
                                            fullWidth
                                            multiline
                                            rows={6}
                                            id='productQA'
                                            name="productQA"
                                            variant='outlined'
                                            value={values.productQA}
                                            onChange={handleChange}
                                            onKeyDown={() => setFieldTouched('productQA')}
                                            placeholder={translations.conversationalSearch!.instructionPlaceholder}
                                            error={(errors.productQA && touched.productQA) || false}
                                            helperText={
                                                <>
                                                    <span>{`${values.productQA.length}/${INSTRUCTION_MAX_LENGTH}`}</span>
                                                    <span><ErrorMessage name='productQA' /></span>
                                                </>
                                            }
                                        />
                                    </FormControl>
                                </SectionContent>
                            </Section>
                            <Section>
                                <TabButton>{translations.conversationalSearch!.comparisonButtonLabel}</TabButton>
                                <SectionContent>
                                    <FormControl>
                                        <Typography>{translations.conversationalSearch!.instructionPrompt}</Typography>
                                        <TextField
                                            fullWidth
                                            multiline
                                            rows={6}
                                            id='comparison'
                                            name='comparison'
                                            variant='outlined'
                                            value={values.comparison}
                                            onChange={handleChange}
                                            onKeyDown={() => setFieldTouched('comparison')}
                                            placeholder={translations.conversationalSearch!.instructionPlaceholder}
                                            error={(errors.comparison && touched.comparison) || false}
                                            helperText={
                                                <>
                                                    <span>{`${values.comparison.length}/${INSTRUCTION_MAX_LENGTH}`}</span>
                                                    <span><ErrorMessage name='comparison' /></span>
                                                </>
                                            }
                                        />
                                    </FormControl>
                                </SectionContent>
                            </Section>
                            <Section>
                                <TabButton>{translations.conversationalSearch!.searchButtonLabel}</TabButton>
                                <SectionContent>
                                    <FormControl>
                                        <Typography>{translations.conversationalSearch!.instructionPrompt}</Typography>
                                        <TextField
                                            fullWidth
                                            multiline
                                            rows={6}
                                            id='search'
                                            name='search'
                                            variant='outlined'
                                            value={values.search}
                                            onChange={handleChange}
                                            onKeyDown={() => setFieldTouched('search')}
                                            placeholder={translations.conversationalSearch!.instructionPlaceholder}
                                            error={(errors.search && touched.search) || false}
                                            helperText={
                                                <>
                                                    <span>{`${values.search.length}/${INSTRUCTION_MAX_LENGTH}`}</span>
                                                    <span><ErrorMessage name="search" /></span>
                                                </>
                                            }
                                        />
                                    </FormControl>
                                </SectionContent>
                            </Section>
                            <Section>
                                <TabButton>{translations.conversationalSearch!.inspirationButtonLabel}</TabButton>
                                <SectionContent>
                                    <FormControl>
                                        <Typography>{translations.conversationalSearch!.instructionPrompt}</Typography>
                                        <TextField
                                            fullWidth
                                            multiline
                                            rows={6}
                                            id='inspiration'
                                            name='inspiration'
                                            variant="outlined"
                                            value={values.inspiration}
                                            onChange={handleChange}
                                            onKeyDown={() => setFieldTouched('inspiration')}
                                            placeholder={translations.conversationalSearch!.instructionPlaceholder}
                                            error={(errors.inspiration && touched.inspiration) || false}
                                            helperText={
                                                <>
                                                    <span>{`${values.inspiration.length}/${INSTRUCTION_MAX_LENGTH}`}</span>
                                                    <span><ErrorMessage name='inspiration' /></span>
                                                </>
                                            }
                                        />
                                    </FormControl>
                                </SectionContent>
                            </Section>
                            <Section>
                                <TabButton>{translations.conversationalSearch!.imageSearchButtonLabel}</TabButton>
                                <SectionContent>
                                    <FormControl>
                                        <Typography>{translations.conversationalSearch!.instructionPrompt}</Typography>
                                        <TextField
                                            fullWidth
                                            multiline
                                            rows={6}
                                            id='imageSearch'
                                            name='imageSearch'
                                            variant="outlined"
                                            value={values.imageSearch}
                                            onChange={handleChange}
                                            onKeyDown={() => setFieldTouched('imageSearch')}
                                            placeholder={translations.conversationalSearch!.instructionPlaceholder}
                                            error={(errors.imageSearch && touched.imageSearch) || false}
                                            helperText={
                                                <>
                                                    <span>{`${values.imageSearch.length}/${INSTRUCTION_MAX_LENGTH}`}</span>
                                                    <span><ErrorMessage name='imageSearch' /></span>
                                                </>
                                            }
                                        />
                                    </FormControl>
                                </SectionContent>
                            </Section>
                        </>
                    );
                }}
            </PageForm>
        </Container>
    );
};

export default CustomInstructionsForm;
