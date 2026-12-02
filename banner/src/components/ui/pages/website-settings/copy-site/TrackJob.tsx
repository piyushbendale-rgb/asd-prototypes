import dayjs from 'dayjs';
import { useState } from 'react';
import { ErrorMessage } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import { CopySiteStatus } from '@/enums/copy-site-status';
import Box from '@/components/ui/common/elements/layout/Box';
import PageForm from '@/components/ui/common/page-form/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { CopySiteOperationType } from '@/enums/copy-site-operation-type';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ListItem from '@/components/ui/common/elements/data-display/List/ListItem';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { getJobStatusAction, setTrackJobFormAction } from '@/store/copy-site/action';
import { CopySitePersonalizationStatus } from '@/enums/copy-site-personalization-status';
import ListItemText from '@/components/ui/common/elements/data-display/List/ListItemText';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { TrackJobValidationSchema } from '@/components/ui/pages/website-settings/copy-site/validation-schema';
import { Section, TitleBox, JobForm, Dialog, Container, ErrorContainer, LinearProgress, LinearProgressError, OperationInfo, Title, Content, Item, StatusInfo, MigrationStepInfo, InfoTitle, List, PersonalizationStatus, CopyStatus, ButtonWrapper } from '@/components/ui/pages/website-settings/copy-site/styles/TrackJob.style';

export type FormData = { jobId: string | null };

const TrackJob: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const { trackJobData, trackJobFormState, isCopySiteJobIdLoading, copySiteJobId } = useAppSelector((state: RootState) => state.copySiteState);

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            setDialogErrors([]);
            if (formData.jobId || copySiteJobId) {
                await appDispatch(getJobStatusAction(formData.jobId || copySiteJobId));
            }
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    const initialValues: FormData = {
        jobId: '',
    };

    const openCreateForm = () => appDispatch(setTrackJobFormAction({ type: 'OPEN_CREATE_FORM' }));

    return (
        <PageForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={() => TrackJobValidationSchema(translations)}
            formEdited={(isChangeTracked) => {
                appDispatch(setTrackJobFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={trackJobFormState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setTrackJobFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={() => {
                appDispatch(setTrackJobFormAction({ type: 'CLOSE_DISCARD_DIALOG' }));
                appDispatch(setTrackJobFormAction({ type: 'FORM_RESETED' }));
            }}
            DiscardConfirmationTitle={translations.copySite!.trackJobDiscardChangesDialogTitle}
            DiscardConfirmationText={translations.copySite!.trackJobDiscardChangesDialogConfirmationText}
            DiscardConfirmationAgreeText={translations.copySite!.trackJobDiscardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.copySite!.trackJobDiscardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, handleChange, validateForm, resetForm }) => {
                return (
                    <>
                        <Section>
                            <TitleBox>
                                <Typography>{translations.copySite!.trackJobTitleText}</Typography>
                                <Typography>{translations.copySite!.trackJobSubTitleText}</Typography>
                            </TitleBox>
                            <JobForm>
                                <FormControl>
                                    <TextField
                                        autoFocus
                                        name='jobId'
                                        size='small'
                                        variant='outlined'
                                        value={values.jobId}
                                        placeholder={translations.copySite!.trackJobFormPlaceholderText}
                                        onChange={handleChange}
                                        error={
                                            (errors.jobId && touched.jobId) ||
                                            false
                                        }
                                        helperText={<ErrorMessage name='jobId' />}
                                    />
                                </FormControl>
                                <SubmitButton
                                    isSaving={isSaving}
                                    disabled={!values.jobId}
                                    onClick={async () => {
                                        const errors = await validateForm();
                                        if (Object.keys(errors).length === 0) {
                                            openCreateForm();
                                        }
                                    }}
                                    endIcon={<Icons.TaskAltOutlined />}
                                    data-automationtestid='form-savebutton'
                                >
                                    {translations.copySite!.trackJobSubmitButtonText}
                                </SubmitButton>
                            </JobForm>
                        </Section>
                        <Dialog
                            open={trackJobFormState.openDialog}
                            title={translations.copySite!.trackJobFormTitleText}
                            onClose={() => {
                                appDispatch(setTrackJobFormAction({ type: 'CLOSE_FORM' }));
                                resetForm();
                            }}
                        >
                            <Box data-dialog='body'>
                                <Container>
                                    <Box>
                                        <Box>
                                            <Box>
                                                {isCopySiteJobIdLoading
                                                    ? <Icons.ContentCopyOutlined />
                                                    : dialogErrors.length > 0
                                                        ? <Icons.ReportProblemOutlined color='error' />
                                                        : ''
                                                }
                                                <TitleBox>
                                                    <Typography>
                                                        {isCopySiteJobIdLoading
                                                            ? translations.copySite!.trackJobLoadingTitle
                                                            : dialogErrors.length > 0
                                                                ? translations.copySite!.trackJobFormErrorTitleText
                                                                : ''
                                                        }
                                                    </Typography>
                                                    <Typography>
                                                        {isCopySiteJobIdLoading
                                                            ? translations.copySite!.trackJobLoadingSubTitle
                                                            : dialogErrors.length > 0
                                                                ? translations.copySite!.trackJobFormErrorSubTitleText
                                                                : ''}
                                                    </Typography>
                                                </TitleBox>
                                            </Box>
                                            {isCopySiteJobIdLoading
                                                && dialogErrors.length === 0
                                                && <LinearProgress />}
                                            {!isCopySiteJobIdLoading
                                                && dialogErrors.length === 0
                                                && <>
                                                    <StatusInfo>
                                                        <Typography>
                                                            {(!trackJobData?.migration
                                                                && trackJobData?.operationType === CopySiteOperationType.SITE_COPY)
                                                                ? translations.copySite!.trackJobFormStatusLabelSiteCopy
                                                                : (trackJobData?.migration
                                                                    && trackJobData?.operationType === CopySiteOperationType.SITE_COPY)
                                                                    ? translations.copySite!.trackJobFormStatusLabelMigrate
                                                                    : translations.copySite!.trackJobFormStatusLabelMerchandisingImport}
                                                        </Typography>
                                                        <CopyStatus status={trackJobData?.status ?? ''}>{trackJobData?.status === CopySiteStatus.RUNNING && <CircularProgress size={16} sx={{ mr: '10px' }} />}{trackJobData?.status ?? ''}</CopyStatus>
                                                    </StatusInfo>
                                                    {trackJobData?.personalizationStatus
                                                        && <StatusInfo>
                                                            <Typography>{translations.copySite!.trackJobFormPersonalizationStatusLabel}</Typography>
                                                            <PersonalizationStatus status={trackJobData?.personalizationStatus}>
                                                                {trackJobData?.personalizationStatus === CopySitePersonalizationStatus.INPROGRESS && <CircularProgress size={16} sx={{ mr: '10px' }} />}
                                                                {translations.copySite![`CopyWebsitePersonalizationStatus-${trackJobData?.personalizationStatus as CopySitePersonalizationStatus}`] ?? '-'}
                                                            </PersonalizationStatus>
                                                        </StatusInfo>
                                                    }
                                                    <OperationInfo>
                                                        <Title>{translations.copySite!.trackJobFormOperationDetailsLabel}</Title>
                                                        <Content>
                                                            <Item>
                                                                <Typography>{translations.copySite!.trackJobFormOperationTypeLabel}</Typography>
                                                                <Typography>
                                                                    {(!trackJobData?.migration
                                                                        && trackJobData?.operationType === CopySiteOperationType.SITE_COPY)
                                                                        ? translations.copySite!.trackJobFormStatusLabelOperationSiteCopy
                                                                        : (trackJobData?.migration
                                                                            && trackJobData?.operationType === CopySiteOperationType.SITE_COPY)
                                                                            ? translations.copySite!.trackJobFormStatusLabelOperationMigrate
                                                                            : translations.copySite!.trackJobFormStatusLabelOperationMerchandisingImport}
                                                                </Typography>
                                                            </Item>
                                                            <Item>
                                                                <Typography>{translations.copySite!.trackJobFormStartTimeLabel}</Typography>
                                                                <Typography>
                                                                    {trackJobData?.startedAt
                                                                        ? dayjs(trackJobData.startedAt).format('DD/MM/YYYY, HH:mm:ss')
                                                                        : '-'}
                                                                </Typography>
                                                            </Item>
                                                            {trackJobData?.finishedAt
                                                                && <Item>
                                                                    <Typography>{translations.copySite!.trackJobFormCompletionTimeLabel}</Typography>
                                                                    <Typography>
                                                                        {trackJobData?.finishedAt
                                                                            ? dayjs(trackJobData.finishedAt).format('DD/MM/YYYY, HH:mm:ss')
                                                                            : '-'}
                                                                    </Typography>
                                                                </Item>
                                                            }
                                                            <Item>
                                                                <Typography>{translations.copySite!.trackJobFormSourceSiteLabel}</Typography>
                                                                <Typography>{trackJobData?.sourceSiteId ?? '-'}</Typography>
                                                            </Item>
                                                            <Item>
                                                                <Typography>{translations.copySite!.trackJobFormDestinationSiteLabel}</Typography>
                                                                <Typography>
                                                                    {trackJobData?.targetSiteId ?? trackJobData?.targetDomainName ?? '-'}
                                                                </Typography>
                                                            </Item>
                                                        </Content>
                                                    </OperationInfo>
                                                    {trackJobData?.migration
                                                        && trackJobData?.operationType === CopySiteOperationType.SITE_COPY
                                                        && <MigrationStepInfo>
                                                            <InfoTitle>
                                                                {translations.copySite!.migrateWebsiteInfoTitle}
                                                            </InfoTitle>
                                                            <List>
                                                                {[
                                                                    translations.copySite!.migrateWebsiteInfoPoint1,
                                                                    translations.copySite!.migrateWebsiteInfoPoint2,
                                                                    translations.copySite!.migrateWebsiteInfoPoint3
                                                                ].map((text) => (
                                                                    <ListItem key={text}>
                                                                        <ListItemText primary={text} />
                                                                    </ListItem>
                                                                ))}
                                                            </List>
                                                        </MigrationStepInfo>
                                                    }
                                                </>}
                                            {dialogErrors.map((item: string, idx: number) => (
                                                <>
                                                    <LinearProgressError />
                                                    <ErrorContainer>
                                                        <Typography key={idx}>{item}</Typography>
                                                    </ErrorContainer>
                                                </>
                                            ))}
                                        </Box>
                                    </Box>
                                </Container>
                            </Box>
                            <Box data-dialog='action'>
                                <ButtonWrapper>
                                    <Button
                                        variant='outlined'
                                        onClick={() => {
                                            appDispatch(setTrackJobFormAction({ type: 'CLOSE_FORM' }));
                                            resetForm();
                                        }}>
                                        {translations.copySite!.copysiteCloseButton}
                                    </Button>
                                    <Button
                                        variant='contained'
                                        endIcon={<Icons.Replay />}
                                        disabled={isCopySiteJobIdLoading || isSaving}
                                        onClick={() => handleSubmit(values || copySiteJobId)}
                                    >
                                        {translations.copySite!.trackJobFormRefreshButton}
                                    </Button>
                                </ButtonWrapper>
                            </Box>
                        </Dialog>
                    </>
                );
            }}
        </PageForm>
    );
};

export default TrackJob;
