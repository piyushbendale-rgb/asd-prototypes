import { useState } from 'react';
import { SelectChangeEvent } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import DiscardDialog from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/DiscardDialog';
import { FormData } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/ToolbarContent';
import ExperimentDetails from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/ExperimentDetails';
import ExperimentVariations from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/ExperimentVariations';
import ExperimentDistribution from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/ExperimentDistribution';
import { DiscardButton } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/styles/ExperimentEditor.style';

const ExperimentEditor: React.FC<
    {
        handleChange: (_event: SelectChangeEvent<number>) => void;
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        values: FormikValues;
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
    }
> = (
    {
        handleChange,
        setFieldTouched,
        setFieldValue,
        values,
        errors,
        touched
    }
) => {
        const { experimentLiveState, slotSelectionState } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { translations } = useTranslation();
        const [discardDraftDialog, setDiscardDraftDialog] = useState(false);

        return (
            <>
                <ExperimentDetails
                    values={values}
                    errors={errors}
                    touched={touched}
                    handleChange={handleChange}
                    setFieldValue={setFieldValue}
                    setFieldTouched={setFieldTouched}
                />

                <ExperimentVariations />

                {experimentLiveState !== 'EXPIRED' && <ExperimentDistribution />}

                {/* Discard only for unsaved and draft campaign */}
                {
                    ['UNSAVED', 'DRAFT'].includes(experimentLiveState)
                    && <>
                        <DiscardButton
                            disabled={!!slotSelectionState.mode}
                            startIcon={<Icons.DeleteOutline />}
                            onClick={() => setDiscardDraftDialog(true)}>
                            {translations.campaignEditor!.discardDraftButtonLabel}
                        </DiscardButton>
                        <DiscardDialog open={discardDraftDialog} setOpen={setDiscardDraftDialog} />
                    </>
                }
            </>
        );
    };

export default ExperimentEditor;
