import { Campaign } from '@/models/Campaign';
import { InputAdornment } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { AutoSave } from '@/components/ui/common/auto-save/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { setSlotSelectionStateAction } from '@/store/campaign-editor/slot-action';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched } from 'formik';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { MaxSlotsPositionAvailable } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/constants';
import { FormData } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/ToolbarContent';
import { ErrorBox, FormControl } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/styles/ToolbarContent.style';
import { CancelIcon, ConfirmIcon, EditIcon } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/styles/SlotForm.style';

const SlotForm: React.FC<
    {
        slotIndex: number;
        handleSubmit: () => void;
        values: FormData;
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        slot: Campaign['slots'][0];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
    }
> = (
    {
        slotIndex,
        handleSubmit,
        values,
        errors,
        touched,
        slot,
        setFieldValue,
        setFieldTouched,
    }
) => {
        const { slotSelectionState: { mode, activeSlotIndex } } = useAppSelector((state: RootState) => state.campaignEditorState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const [originalPositions, setOriginalPositions] = useState<number[]>([]);
        const [draftValueState, setDraftValueState] = useState(
            slot.positions?.length
                ? `${slot.positions[0] + 1}-${slot.positions.at(-1)! + 1}`
                : ''
        );

        const handleEditing = (isEdit: boolean) => {
            if (isEdit) {
                setOriginalPositions([...slot.positions]);
                setDraftValueState(
                    slot.positions?.length
                        ? `${slot.positions[0] + 1}-${slot.positions.at(-1)! + 1}`
                        : ''
                );

                appDispatch(setSlotSelectionStateAction({ type: 'EDIT_SLOT', activeSlotIndex: slotIndex }));
            } else {
                appDispatch(setSlotSelectionStateAction({ type: 'RESET_SLOT' }));
            }
        };

        useEffect(() => {
            if (Array.isArray(slot.positions)) {
                setDraftValueState(
                    slot.positions.length
                        ? `${slot.positions[0] + 1}-${slot.positions.at(-1)! + 1}`
                        : ''
                );
            } else {
                setDraftValueState(slot.positions ?? '');
            }
        }, [slot.positions, mode]);

        return (
            <FormControl>
                <label htmlFor="position">{translations.campaignEditor!.slotPositionsLabel}</label>
                <TextField
                    name={`slots[${slotIndex}].positions`}
                    id={`slots[${slotIndex}].positions`}
                    size="small"
                    placeholder={translations.campaignEditor!.slotPositionsPlaceholder}
                    value={draftValueState}
                    onChange={(e) => {
                        setDraftValueState(e.target.value);
                        setFieldTouched(`slots[${slotIndex}].positions`, false, false);
                    }}
                    fullWidth
                    variant="outlined"
                    disabled={mode === null || slotIndex !== activeSlotIndex}
                    error={
                        Boolean((errors?.slots?.[slotIndex] as FormikErrors<{ positions: number[] }>)?.positions)
                        && Boolean((touched?.slots?.[slotIndex] as FormikTouched<{ positions: number[] }>)?.positions)
                    }
                    helperText={<ErrorMessage name={`slots[${slotIndex}].positions`} />}
                    InputProps={{
                        endAdornment: (
                            <InputAdornment position="end">
                                {
                                    mode === null
                                        ? (
                                            <EditIcon
                                                onClick={() => {
                                                    if (slotIndex !== activeSlotIndex) {
                                                        handleEditing(true);
                                                    }
                                                }
                                                }
                                            />
                                        ) : slotIndex === activeSlotIndex ? (
                                            <>
                                                <ConfirmIcon
                                                    onClick={async () => {
                                                        const match = draftValueState.match(/^(-?\d+)-(\d+)$/);
                                                        if (!match) {
                                                            setFieldTouched(`slots[${slotIndex}].positions`, true);
                                                            setFieldValue(`slots[${slotIndex}].positions`, draftValueState, true);
                                                            return;
                                                        }
                                                        const start = Number(match[1]) - 1;
                                                        const end = Number(match[2]) - 1;
                                                        if (end >= MaxSlotsPositionAvailable) {
                                                            await setFieldTouched(`slots[${slotIndex}].positions`, true);
                                                            await setFieldValue(`slots[${slotIndex}].positions`, [start, end], true);
                                                            return;
                                                        }
                                                        const step = start <= end ? 1 : -1;

                                                        const range = Array.from(
                                                            { length: Math.abs(end - start) + 1 },
                                                            (_, i) => start + i * step
                                                        );
                                                        await setFieldValue(`slots[${slotIndex}].positions`, range, false);
                                                        await setFieldTouched(`slots[${slotIndex}].positions`, false);
                                                        handleSubmit();
                                                    }}
                                                />

                                                <CancelIcon
                                                    onClick={async () => {
                                                        if (mode === 'create') {
                                                            const updatedSlots = values.slots.filter((_, index) => index !== slotIndex);
                                                            await setFieldValue('slots', updatedSlots, false);
                                                            await setFieldTouched(`slots[${slotIndex}].positions`, false);
                                                            handleSubmit();
                                                            return;
                                                        }

                                                        setDraftValueState(
                                                            originalPositions?.length
                                                                ? `${originalPositions[0] + 1}-${originalPositions.at(-1)! + 1}`
                                                                : ''
                                                        );
                                                        await setFieldValue(`slots[${slotIndex}].positions`, originalPositions || [], false);
                                                        await setFieldTouched(`slots[${slotIndex}].positions`, false);
                                                        handleSubmit();
                                                    }}
                                                />
                                            </>
                                        ) : null
                                }
                            </InputAdornment>
                        )
                    }}
                />
                {slot.boosts.length <= 0 && (
                    <ErrorBox>
                        <Typography>
                            {translations.campaignEditor!.noBoostRulesWarningLabel}
                        </Typography>
                    </ErrorBox>
                )}
                <AutoSave
                    handleSubmit={() => undefined}
                    handleErrors={() => undefined}
                    resetState={mode === null}
                    validateAllFields
                />
            </FormControl>
        );
    };

export default SlotForm;
