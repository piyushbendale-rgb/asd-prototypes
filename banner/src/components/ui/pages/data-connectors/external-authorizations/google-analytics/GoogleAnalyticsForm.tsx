import delay from 'lodash/delay';
import { ErrorMessage } from 'formik';
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import { ProviderResponse } from '@/models/ExternalAuthorization';
import { ExternalAuthStatus } from '@/enums/external-auth-status';
import DialogForm from '@/components/ui/common/dialoge-form/Index';
import AdminButton from '@/components/ui/common/admin-button/Index';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import { ExternalAuthAppTypes } from '@/enums/external-auth-app-types';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import TextHighlighter from '@/components/ui/common/text-highlighter/Index';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import RevokeAccessDialog from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/RevokeAccessDialog';
import { validationSchema } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/validation-schema';
import DeleteWebsiteDialog from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/DeleteWebsiteDialog';
import GoogleAnalyticsListBox from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/GoogleAnalyticsListBox';
import { createExternalAuthorizationAuthorizeAction, getProviderForWebsiteAction, getProvidersAction, setFormAction, updateExternalAuthorizationAction, verifyExternalAuthorizationAction } from '@/store/external-authorizations/action';
import { FormControlWrapper, Note, Option, ScrollableBox, Title, DialogContainerBox, FormControl, Controls, ListOption, VerifyButton, RemoveButton } from '@/components/ui/pages/data-connectors/external-authorizations/google-analytics/style/GoogleAnalyticsForm.style';

type FormData = Pick<ProviderResponse, 'authId'> & {
    websites: Array<{ id: string, label: string }>
};

const GoogleAnalyticsForm: React.FC<{}> = () => {
    const { websites, selectedWebsite } = useAppSelector((state: RootState) => state.websitesState);
    const { formState, providers } = useAppSelector((state: RootState) => state.externalAuthorizationsState);
    const [keyword, setKeyword] = useState(null as string | null);
    const [isSaving, setIsSaving] = useState(false);
    const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
    const [openRevokeAccessDialog, setOpenRevokeAccessDialog] = useState(false);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [siteStatusMap, setSiteStatusMap] = useState<Record<string, string>>({});
    const [websiteToDeleteID, setWebsiteToDeleteID] = useState(null as string | null);
    const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const router = useRouter();

    const handleCloseForm = () => {
        appDispatch(setFormAction({ type: 'CLOSE_FORM' }));
        // Close and redirect to the main page
        if (!providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]) {
            delay(() => { router.push('/data-connectors/external-authorizations/'); }, 300);
        }
    };

    const handleReverify = async (authId: number) => {
        try {
            setDialogErrors([]);
            await appDispatch(verifyExternalAuthorizationAction(authId));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getProvidersAction());
            setDialogErrors(errorStringSet);
        }
    };


    const handleSubmit = async (formData: FormData) => {
        setIsSaving(true);
        try {
            setDialogErrors([]);
            const siteIds = formData.websites.map((w: { id: string }) => w.id.split('|')[1].trim());

            if (formData.authId && providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status === ExternalAuthStatus.AUTHORIZED) {
                await appDispatch(updateExternalAuthorizationAction(formData.authId, { siteIds }));
                handleCloseForm();
                setIsSaving(false);
                return;
            }

            const authUrl = await appDispatch(
                createExternalAuthorizationAuthorizeAction({
                    siteIds,
                    provider: ExternalConnectorTypes.GOOGLE_ANALYTICS,
                    appType: ExternalAuthAppTypes.GOOGLE_ANALYTICS,
                    authId: formData.authId || undefined
                })
            );

            // OAuth Redirect. Added delay so formik can re-fresh 
            delay(() => window.location.replace(authUrl.toString()), 500);
            return;
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(getProvidersAction());
            setDialogErrors(errorStringSet);
        } finally {
            setIsSaving(false);
        }
    };

    let initialValues: FormData = {
        websites: [{
            id: selectedWebsite.id + ' | ' + selectedWebsite.siteId,
            label: selectedWebsite.name
        }],
    };

    if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]) {
        initialValues = {
            authId: providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.authId ?? 0,
            websites: providers[ExternalConnectorTypes.GOOGLE_ANALYTICS].websites.map(({ Id, siteId, name }) => ({
                id: Id + ' | ' + siteId,
                label: name
            }))
        };
    }

    return (
        <DialogForm
            initialValues={initialValues}
            enableReinitialize
            validationSchema={() => validationSchema(translations)}
            onSubmit={handleSubmit}
            formEdited={(isChangeTracked) => {
                setDialogErrors([]);
                appDispatch(setFormAction({ type: isChangeTracked ? 'FORM_EDITED' : 'FORM_RESETED' }));
            }}
            DiscardConfirmationOpenDialog={formState.openDiscardDialog}
            DiscardConfirmationCancelAction={() => appDispatch(setFormAction({ type: 'CLOSE_DISCARD_DIALOG' }))}
            DiscardConfirmationConfirmAction={handleCloseForm}
            DiscardConfirmationText={translations.googleAnalyticsConfigurations!.discardChangesDialogConfirmationText}
            DiscardConfirmationTitle={translations.googleAnalyticsConfigurations!.discardChangesDialogTitle}
            DiscardConfirmationAgreeText={translations.googleAnalyticsConfigurations!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.googleAnalyticsConfigurations!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, touched, values, setFieldValue }) => {
                return (
                    <>
                        <DialogContainerBox>
                            {/* Dialog Body */}
                            <Box>
                                <ScrollToPosition shouldTrigger={dialogErrors.length > 0 || Object.entries(siteStatusMap).some(([_, status]) => status === ExternalAuthStatus.AUTHORIZED)} />
                                {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                                {Object.entries(siteStatusMap).some(([_, status]) => status === ExternalAuthStatus.AUTHORIZED) && (
                                    <ErrorBanner
                                        messages={[
                                            <>
                                                {translations.googleAnalyticsConfigurations!.websitesAlreadyConnectedNote}
                                                {Object.entries(siteStatusMap)
                                                    .filter(([_, status]) => status === ExternalAuthStatus.AUTHORIZED)
                                                    .map(([siteId, _], index) => (
                                                        <span key={siteId}>
                                                            {index > 0 ? ', ' : ' '}
                                                            <strong>
                                                                {websitesMapBySiteId?.[siteId]?.name ?? siteId}
                                                            </strong>
                                                        </span>
                                                    ))}
                                            </>
                                        ]}
                                    />
                                )}
                                <FormControlWrapper>
                                    <Controls>
                                        <Title>{translations.googleAnalyticsConfigurations!.formChooseAPICredentialLabel}</Title>
                                        {
                                            formState.formType === 'edit'
                                            && <Box>
                                                {
                                                    providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status === ExternalAuthStatus.AUTHORIZED
                                                    && <VerifyButton
                                                        variant='text'
                                                        title={translations.googleAnalyticsConfigurations!.tooltipVerify.replace('__website_length__', (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.websites.length ?? 0).toString())}
                                                        endIcon={<Icons.InfoOutlined />}
                                                        onClick={() => handleReverify(providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.authId ?? 0)}
                                                    >
                                                        {translations.googleAnalyticsConfigurations!.reverifyButtonLabel}
                                                    </VerifyButton>
                                                }

                                                <AdminButton
                                                    onClick={() => setOpenRevokeAccessDialog(true)}
                                                    variant='outlined'
                                                    title={translations.googleAnalyticsConfigurations!.tooltipRevoke.replace('__website_length__', (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.websites.length ?? 0).toString())}
                                                    endIcon={< Icons.InfoOutlined />}
                                                    disabled={values.websites.some((website) => !websitesMapBySiteId?.[website.id.split(' | ')[1]])}
                                                >
                                                    {translations.googleAnalyticsConfigurations!.revokeAccessButtonLabel}
                                                </AdminButton>
                                            </Box>
                                        }
                                    </Controls>
                                    <FormControl>
                                        <label htmlFor="term">
                                            {translations.googleAnalyticsConfigurations!.formFilterLabel}
                                        </label>
                                        <Autocomplete
                                            multiple
                                            limitTags={0}
                                            disableCloseOnSelect
                                            disableClearable
                                            value={values.websites}
                                            onChange={async (_, newValue) => {
                                                const selectedWebsites = newValue as Array<{ id: string, label: string }>;
                                                setFieldValue('websites', selectedWebsites);

                                                const currentSelectedIds = selectedWebsites.map(
                                                    site => site.id?.toString().split(' | ')[1].trim()
                                                );
                                                setSiteStatusMap(prev => {
                                                    const updatedMap: Record<string, string> = {};
                                                    currentSelectedIds.forEach(id => {
                                                        if (prev[id]) {
                                                            updatedMap[id] = prev[id];
                                                        }
                                                    });
                                                    return updatedMap;
                                                });

                                                const sitesToFetch = selectedWebsites.filter((website) => {
                                                    const siteId = website.id?.toString().split(' | ')[1].trim();
                                                    const isAlreadyAuthorized = providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.websites?.some(
                                                        (site) => site.siteId === siteId
                                                    );
                                                    return siteId && !siteStatusMap[siteId] && selectedWebsite.siteId !== siteId && !isAlreadyAuthorized;
                                                });

                                                if (sitesToFetch.length === 0) return;

                                                const newLoadingStates = sitesToFetch.reduce((acc, site) => {
                                                    const id = site.id?.toString().split(' | ')[1].trim();
                                                    acc[id] = 'loading';
                                                    return acc;
                                                }, {} as Record<string, string>);

                                                setSiteStatusMap(prev => ({ ...prev, ...newLoadingStates }));
                                                const requests = sitesToFetch.map(async (website) => {
                                                    const siteId = website.id?.toString().split(' | ')[1].trim();
                                                    const response = await (appDispatch(
                                                        getProviderForWebsiteAction(ExternalConnectorTypes.GOOGLE_ANALYTICS, siteId)
                                                    ) as any);

                                                    const authId = response?.[0]?.authId;
                                                    return { id: siteId, status: authId ? 'authorized' : 'unauthorized' };
                                                });

                                                const results = await Promise.all(requests);

                                                const finalResults = results.reduce((acc, res) => {
                                                    if (res.id) acc[res.id] = res.status;
                                                    return acc;
                                                }, {} as Record<string, string>);

                                                setSiteStatusMap(prev => ({ ...prev, ...finalResults }));
                                            }}
                                            onInputChange={async (_, newInputValue, reason) => {
                                                if (reason === 'input') {
                                                    setKeyword(newInputValue);
                                                }
                                            }}
                                            isOptionEqualToValue={(option, value) => {
                                                return option.label === value.label && option.id === value.id;
                                            }}
                                            renderTags={() => []}
                                            getOptionDisabled={(option) => {
                                                if (
                                                    formState.formType === 'create'
                                                    && (option.id?.toString().split(' | ')[1].trim()) === selectedWebsite.siteId
                                                ) {
                                                    return true;
                                                }
                                                if (
                                                    formState.formType === 'edit'
                                                    && providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.websites?.find(({ siteId }) => siteId === option.id?.toString().split(' | ')[1].trim())
                                                ) {
                                                    return true;
                                                }
                                                return false;
                                            }}
                                            renderOption={(props, option, { selected }) => {
                                                const { key, ...rest } = props;

                                                return (
                                                    <li key={key} {...rest}>
                                                        <Checkbox
                                                            checked={selected}
                                                            style={{ marginRight: 8 }}
                                                            checkedIcon={
                                                                props['aria-disabled']
                                                                    ? <Icons.DisabledByDefaultOutlined />
                                                                    : <Icons.Check />
                                                            }
                                                        />
                                                        <ListOption>
                                                            <TextHighlighter text={option.label} keyword={keyword} />
                                                            {
                                                                props['aria-disabled']
                                                                && providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status === ExternalAuthStatus.AUTHORIZED
                                                                && <Typography>{translations.googleAnalyticsConfigurations!.formAlreadyAuthenticated}</Typography>
                                                            }
                                                        </ListOption>

                                                    </li>
                                                );
                                            }}
                                            options={
                                                websites
                                                    .map((siteId) => ({
                                                        id: (websitesMapBySiteId?.[siteId].id ?? 0) + ' | ' + siteId,
                                                        label: websitesMapBySiteId?.[siteId].name ?? '',
                                                    }))
                                                    .sort((a, b) => {
                                                        const selectedName = selectedWebsite.name.toLowerCase();

                                                        const aSelected = a.label.toLowerCase() === selectedName;
                                                        const bSelected = b.label.toLowerCase() === selectedName;

                                                        if (aSelected && !bSelected) return -1;
                                                        if (!aSelected && bSelected) return 1;

                                                        return a.label.localeCompare(b.label, undefined, {
                                                            sensitivity: 'base'
                                                        });
                                                    })
                                            }
                                            ListboxComponent={GoogleAnalyticsListBox}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    fullWidth
                                                    size="small"
                                                    name="website"
                                                    variant="outlined"
                                                    placeholder={translations.googleAnalyticsConfigurations!.formFilterPlaceholder}
                                                    error={touched.websites && Boolean(errors.websites)}
                                                    helperText={<ErrorMessage name="website" />}
                                                />
                                            )}
                                        />
                                    </FormControl>
                                    {
                                        values.websites.length === 0 ?
                                            (
                                                <NoDataBox text={translations.googleAnalyticsConfigurations!.noWebsiteSelected} />
                                            ) :
                                            (
                                                <ScrollableBox>
                                                    {
                                                        ([...values.websites])
                                                            .sort((a, b) => {
                                                                const aId = a.id.split(' | ')[1]?.trim();
                                                                const bId = b.id.split(' | ')[1]?.trim();
                                                                // Sort selected site to the top
                                                                if (aId === selectedWebsite?.siteId) return -1;
                                                                if (bId === selectedWebsite?.siteId) return 1;
                                                                // Sort restricted sites to the end
                                                                const aExists = !!websitesMapBySiteId?.[aId];
                                                                const bExists = !!websitesMapBySiteId?.[bId];
                                                                if (aExists && !bExists) return -1;
                                                                if (!aExists && bExists) return 1;

                                                                return 0;
                                                            }).map((website) => {
                                                                return (
                                                                    <Option key={website.id} isRestricted={!websitesMapBySiteId?.[website.id.split(' | ')[1].trim()]}>
                                                                        <Typography >{website?.label}</Typography>
                                                                        {(() => {
                                                                            const siteId = website.id?.toString().split(' | ')[1].trim();

                                                                            const canPassConditions = (
                                                                                (formState.formType === 'edit' && websitesMapBySiteId?.[siteId]) ||
                                                                                (formState.formType === 'create' && siteId !== selectedWebsite.siteId && websitesMapBySiteId?.[siteId])
                                                                            );
                                                                            const isRemovable = canPassConditions && values.websites.length > 1 && siteId !== selectedWebsite.siteId;
                                                                            const isDisabled = !isRemovable;

                                                                            if (!websitesMapBySiteId?.[website.id.split(' | ')[1].trim()]) {
                                                                                return null;
                                                                            }

                                                                            return (
                                                                                <Tooltip
                                                                                    title={isDisabled ? translations.googleAnalyticsConfigurations!.websiteCannotBeRemovedTooltip : ''}
                                                                                    placement="top"
                                                                                >
                                                                                    <span>
                                                                                        <RemoveButton
                                                                                            icon="RemoveCircleOutlineOutlined"
                                                                                            disabled={isDisabled}
                                                                                            onClick={() => {

                                                                                                if (isDisabled) return;

                                                                                                const isGAsite = providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.websites?.some(
                                                                                                    (site) => site.siteId === siteId
                                                                                                );

                                                                                                if (formState.formType === 'edit' && isGAsite) {
                                                                                                    setWebsiteToDeleteID(siteId);
                                                                                                    setOpenDeleteDialog(true);
                                                                                                } else {
                                                                                                    setFieldValue(
                                                                                                        'websites',
                                                                                                        values.websites.filter((site) => site.id !== website.id)
                                                                                                    );
                                                                                                    const siteIdToRemove = website.id?.toString().split(' | ')[1].trim();
                                                                                                    setSiteStatusMap(prev => {
                                                                                                        const newMap = { ...prev };
                                                                                                        delete newMap[siteIdToRemove];
                                                                                                        return newMap;
                                                                                                    });
                                                                                                }
                                                                                            }}
                                                                                        />
                                                                                    </span>
                                                                                </Tooltip>
                                                                            );
                                                                        })()}
                                                                        {
                                                                            !websitesMapBySiteId?.[website.id.split(' | ')[1].trim()] &&
                                                                            <Typography>{translations.googleAnalyticsConfigurations!.connectorsTableColumnRestricted}</Typography>
                                                                        }
                                                                    </Option>
                                                                );
                                                            }
                                                            )
                                                    }
                                                </ScrollableBox>
                                            )
                                    }
                                    {
                                        providers?.[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status !== ExternalAuthStatus.AUTHORIZED
                                        && <Note>{translations.googleAnalyticsConfigurations!.noteRedirect}</Note>
                                    }
                                </FormControlWrapper>
                            </Box>

                        </DialogContainerBox>
                        {/* Dialog Action */}
                        <Box data-dialog="action">
                            <Button
                                disabled={isSaving}
                                variant="outlined"
                                onClick={() => {
                                    if (providers[ExternalConnectorTypes.GOOGLE_ANALYTICS] || formState.edited) {
                                        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
                                    } else {
                                        router.push('/data-connectors/external-authorizations/');
                                    }
                                }}
                                data-automationtestid='form-discardbutton'
                            >
                                {translations.googleAnalyticsConfigurations!.formDiscardButtonLabel}
                            </Button>
                            <SubmitButton
                                isSaving={isSaving}
                                disabled={
                                    websites.length === 0
                                    || values.websites.length === 0
                                    || Object.values(siteStatusMap).some(status => status === 'authorized')
                                }
                                data-automationtestid='form-savebutton'
                                endIcon={
                                    providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status !== ExternalAuthStatus.AUTHORIZED
                                        ? <Icons.OpenInNewOutlined />
                                        : null
                                }
                            >   {
                                    providers[ExternalConnectorTypes.GOOGLE_ANALYTICS]?.status === ExternalAuthStatus.AUTHORIZED
                                        ? translations.googleAnalyticsConfigurations!.formUpdateButtonLabel
                                        : translations.googleAnalyticsConfigurations!.formAuthorizeButtonLabel
                                }
                            </SubmitButton>
                        </Box>

                        {/* Dialogs */}
                        <RevokeAccessDialog
                            authId={values?.authId ?? 0
                            }
                            openDialog={openRevokeAccessDialog}
                            setOpenDialog={setOpenRevokeAccessDialog}
                        />
                        <DeleteWebsiteDialog
                            websiteToDeleteID={websiteToDeleteID ?? ''}
                            openDialog={openDeleteDialog}
                            setOpenDialog={setOpenDeleteDialog}
                        />
                    </>
                );
            }}
        </DialogForm>
    );
};

export default GoogleAnalyticsForm;
