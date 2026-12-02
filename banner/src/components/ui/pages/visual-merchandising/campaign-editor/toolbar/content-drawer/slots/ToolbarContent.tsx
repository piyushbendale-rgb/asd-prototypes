import { Form, Formik } from 'formik';
import React, { useState } from 'react';
import { Campaign } from '@/models/Campaign';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import Chip from '@/components/ui/common/elements/data-display/Chip';
import { slotVariationsColors } from '@/store/campaign-editor/slice';
import Collapse from '@/components/ui/common/elements/utils/Collapse';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { createNewSlotAction, setSlotSelectionStateAction } from '@/store/campaign-editor/slot-action';
import LockableWrapper from '@/components/ui/pages/visual-merchandising/campaign-editor/LockableWrapper';
import { MaxSlotsCount } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/constants';
import SlotForm from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/SlotForm';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import SlotBoosts from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/SlotBoosts';
import SlotHeader from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/SlotHeader';
import DeleteSlotDialog from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/DeleteSlotDialog';
import { validationSchema } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/validation-schema';
import { ActionButtonContainer, Container, NoteBox, SectionHeader, SlotBox, SlotContent } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/slots/styles/ToolbarContent.style';

export type FormData = Pick<Campaign, 'slots'>;

const ToolbarContent: React.FC = () => {
    const {
        childCampaignEditorFormState,
        currentCampaignIndex,
        uiLockState,
        experimentLiveState,
        parentCampaignEditorState,
        slotSelectionState: { mode, activeSlotIndex },
        tabValidationState
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const appDispatch = useAppDispatch();
    const currentCampaign = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;
    const activeTabValidation = experimentLiveState !== 'EMPTY'
        ? tabValidationState.childCampaigns[currentCampaignIndex]
        : tabValidationState.parentCampaign;
    const { slots = [] } = currentCampaign ?? {};
    const [openSlots, setOpenSlots] = useState<Record<number, boolean>>(Object.fromEntries(slots.map(s => [s.index, false])));
    const [deleteSlotIndex, setDeleteSlotIndex] = useState<number | null>(null);
    const { translations } = useTranslation();

    const slotHasInvalidBoosts = slots.map(slot =>
        slot.boosts?.some(boost =>
            ['=', '!='].includes(boost.operator)
                ? !(boost.operand?.length > 0)
                : !boost.field?.trim()
        ) ?? false
    );

    // `contains` is only supported at the campaign level, so flag it in slots as soon as it is selected
    const slotHasContainsBoost = slots.map(slot => slot.boosts?.some(boost => boost.operator === 'contains') ?? false);

    const handleSubmit = async (formData: FormData) => {
        // Build a fresh position->slot map from current form values.
        const slotPositionMap = formData.slots.reduce<Record<number, number>>(
            (acc, slot, slotIndex) => {
                slot.positions?.forEach((position: number) => {
                    acc[position] = slotIndex;
                });
                return acc;
            },
            {}
        );

        // Reconcile/search fetch should happen only when all are true:
        // 1) user is in slot position edit mode,
        // 2) edited slot positions changed,
        // This avoids unnecessary calls for create flow or no-op position confirmations.
        const activeSlot = formData.slots[activeSlotIndex ?? 0];
        const previousSlot = currentCampaign.slots?.[activeSlotIndex ?? 0];
        const shouldReconcileAndFetch = (previousSlot?.positions?.length ?? 0) !== activeSlot?.positions?.length || mode === 'create';

        if (experimentLiveState !== 'EMPTY') {
            appDispatch(
                setChildCampaignEditorFormAction(
                    'SLOTS',
                    { slots: formData.slots, slotPositionMap },
                    shouldReconcileAndFetch
                )
            );
        } else {
            appDispatch(
                setParentCampaignEditorFormStateAction(
                    'SLOTS',
                    { slots: formData.slots, slotPositionMap },
                    shouldReconcileAndFetch
                )
            );
        }

        appDispatch(setSlotSelectionStateAction({ type: 'RESET_SLOT' }));
    };

    const initialValues: FormData = {
        slots: (slots || []).map((slot, index) => ({
            index: slot.index ?? index,
            label: slot.label ?? '',
            positions: slot.positions ?? [],
            boosts: slot.boosts ?? []
        }))
    };

    return (
        <LockableWrapper isLocked={uiLockState[CampaignEditorSettingsTypes.SLOTS]}>
            <Formik
                initialValues={initialValues}
                enableReinitialize={true}
                validationSchema={validationSchema(
                    currentCampaign.addedProducts,
                    currentCampaign.contents,
                    translations,
                    false
                )}
                onSubmit={handleSubmit}
            >
                {({ errors, values, touched, setFieldTouched, setFieldValue, handleSubmit }) => {
                    return (
                        <Form data-automationtestid='form'>
                            <Container>
                                <SectionHeader>{translations.campaignEditor!.slotsHeaderLabel}</SectionHeader>
                                {
                                    values.slots.length === 0 ? (
                                        <NoDataBox text={translations.campaignEditor!.noSlotsYetLabel} />
                                    ) : (
                                        values.slots.map((slot, index) => (
                                            <SlotBox key={slot.index}>
                                                {/* Slot SlotHeader */}
                                                <SlotHeader
                                                    setDeleteSlotIndex={setDeleteSlotIndex}
                                                    setOpenSlots={setOpenSlots}
                                                    openSlots={openSlots}
                                                    index={index}
                                                    slot={slot}
                                                    hasError={
                                                        slotHasContainsBoost[index]
                                                        || (
                                                            (slotHasInvalidBoosts[index] || slot.boosts.length <= 0)
                                                            && activeTabValidation?.[CampaignEditorSettingsTypes.SLOTS]
                                                        )
                                                    }
                                                />
                                                {/* Slot Content */}
                                                <Collapse
                                                    in={openSlots[slot.index]}
                                                    timeout="auto"
                                                    unmountOnExit
                                                >
                                                    <SlotContent backgroundColor={slotVariationsColors[slot.index]}>
                                                        <Box>
                                                            {
                                                                slotHasInvalidBoosts[index]
                                                                && activeTabValidation?.[CampaignEditorSettingsTypes.SLOTS]
                                                                && (
                                                                    <NoteBox>
                                                                        <Typography>
                                                                            {translations.campaignEditor!.incompleteSlotBoostRulesNote}
                                                                        </Typography>
                                                                    </NoteBox>
                                                                )}
                                                            {
                                                                slotHasContainsBoost[index]
                                                                && (
                                                                    <NoteBox>
                                                                        <Typography>
                                                                            {translations.campaignEditor!.slotContainsNotSupportedNote}
                                                                        </Typography>
                                                                    </NoteBox>
                                                                )}
                                                            <SlotForm
                                                                slotIndex={index}
                                                                values={values}
                                                                errors={errors}
                                                                touched={touched}
                                                                slot={slot}
                                                                setFieldValue={setFieldValue}
                                                                setFieldTouched={setFieldTouched}
                                                                handleSubmit={handleSubmit}
                                                            />
                                                            <SlotBoosts
                                                                slot={slot}
                                                                index={index}
                                                            />
                                                        </Box>
                                                    </SlotContent>
                                                </Collapse>
                                            </SlotBox>
                                        ))
                                    )
                                }
                                <DeleteSlotDialog
                                    slotIndex={deleteSlotIndex}
                                    openDialog={deleteSlotIndex !== null}
                                    setOpenDialog={(open) => {
                                        if (!open) setDeleteSlotIndex(null);
                                    }}
                                    setOpenSlots={setOpenSlots}
                                />
                                <ActionButtonContainer>
                                    <Button
                                        variant='contained'
                                        size='small'
                                        onClick={() => {
                                            appDispatch(createNewSlotAction());
                                            setOpenSlots(prev => {
                                                const next = Object.fromEntries(
                                                    Object.keys(prev).map(key => [key, false])
                                                );
                                                return {
                                                    ...next,
                                                    [slots.length]: true
                                                };
                                            });
                                        }}
                                        startIcon={(mode === 'create' || mode === 'edit')
                                            ? null
                                            : <Icons.Add />
                                        }
                                        fullWidth
                                        disabled={
                                            (mode === 'create' || mode === 'edit')
                                            || slots.length >= MaxSlotsCount
                                        }
                                    >
                                        {(mode === 'create' || mode === 'edit') ? (
                                            translations.campaignEditor!.toolbarSelectingLabel
                                        ) : (
                                            translations.campaignEditor!.toolbarAddNewSlotLabel
                                        )}
                                    </Button>
                                    {(mode === 'create' || mode === 'edit') && (
                                        <Typography>
                                            <ReplaceStringKeyword
                                                inputText={translations.campaignEditor!.escCancelLabel}
                                                searchText="__escChip__"
                                            >
                                                <Chip size="small" label={translations.campaignEditor!.escChip} />
                                            </ReplaceStringKeyword>
                                        </Typography>
                                    )}
                                    {
                                        (slots.length >= MaxSlotsCount && mode !== 'create')
                                        && <Typography>
                                            {translations.campaignEditor!.maxSlotsInfoLabel}
                                        </Typography>
                                    }
                                </ActionButtonContainer>
                            </Container>
                        </Form>
                    );
                }}
            </Formik>
        </LockableWrapper>
    );
};

export default ToolbarContent;
