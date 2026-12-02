import React, { useState } from 'react';
import { DragEndEvent } from '@dnd-kit/core';
import { HardSort } from '@/models/HardSort';
import { arrayMove } from '@dnd-kit/sortable';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import PageForm from '@/components/ui/common/page-form/Index';
import { useStableUniqueKeys } from '@/hooks/useStableUniqueKeys';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import DragAndDrop from '@/components/ui/common/drag-and-drop/Index';
import SearchConfigurationName from '@/enums/search-configuration-name';
import Button from '@/components/ui/common/elements/input/Button/Index';
import SearchConfigurationType from '@/enums/search-configuration-type';;
import FormActionSavebar from '@/components/ui/common/form-action-save-bar/Index';
import { useAppDispatch, useTranslation, useSearchConfigurations, useFeeds } from '@/store';
import SortableBoost from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/SortableBoost';
import { newBoostInitialValue } from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/constants';
import SortableTieBreaker from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/SortableTieBreaker';
import { validationSchema } from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/validation-schema';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction, setFormAction } from '@/store/search-configurations/action';
import { Section, FormWrapper, Boosts, SectionContent, SectionHeader, SectionTitle } from '@/components/ui/pages/search-optimizations/background-configurations/hard-sorts/styles/HardSorts.style';

export type FormData = {
    hardSortBoosts: HardSort[];
    hardSortTieBreaker: HardSort[];
};

const HardSortsForm = () => {
    const firstFeed = useFeeds().firstFeed;
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = useState(false);
    const { searchConfigurations, formState } = useSearchConfigurations();

    const hardSort = searchConfigurations?.[SearchConfigurationName.HARD_SORTS]?.value;
    const hardSortValue = hardSort ? JSON.parse(hardSort) : null;
    const hardSortBoosts: HardSort[] = hardSortValue?.filter((item: HardSort) => !item.direction) ?? [];
    const hardSortTieBreaker: HardSort[] = hardSortValue?.filter((item: HardSort) => item.direction) ?? [];

    const handleSubmit = async (formData: FormData) => {
        try {
            setIsSaving(true);
            const updatedHardSorts = formData.hardSortBoosts.map(({ direction: _direction, ...rest }) => rest);
            const updatedTieBreaker = formData.hardSortTieBreaker.map(({ operator: _direction, operand: _operand, ...rest }) => rest);

            const configurations: Array<SearchConfiguration> = [
                {
                    name: SearchConfigurationName.HARD_SORTS,
                    value: JSON.stringify([...(updatedHardSorts ?? []), ...(updatedTieBreaker ?? [])]),
                    type: SearchConfigurationType.SEARCH,
                    feedId: firstFeed.id ?? 0
                },
            ];
            await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations));
            appDispatch(setFormAction({ type: 'FORM_RESETED' }));
        } catch (error) {
            await appDispatch(getSearchConfigurationsAction());
        } finally {
            setIsSaving(false);
        }
    };

    const useHardSortKeys = (values: FormData) => {
        const boostsKeys = useStableUniqueKeys(values.hardSortBoosts);
        const tieBreakerKeys = useStableUniqueKeys(values.hardSortTieBreaker);
        return { boostsKeys, tieBreakerKeys };
    };

    const initialValues: FormData = {
        hardSortBoosts: hardSortBoosts.map(item => ({
            field: item.field ?? '',
            operator: item.operator ?? '',
            direction: '',
            operand: item.operand ?? [],
        })),
        hardSortTieBreaker: hardSortTieBreaker.map(item => ({
            field: item.field ?? '',
            operator: '',
            direction: item.direction ?? 'asc',
            operand: item.operand ?? [],
        }))
    };

    return (
        <PageForm
            enableReinitialize
            initialValues={initialValues}
            onSubmit={handleSubmit}
            validationSchema={() => validationSchema(translations)}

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
            DiscardConfirmationTitle={translations.hardSorts!.discardChangesDialogTitle}
            DiscardConfirmationText={translations.hardSorts!.discardChangesDialogConfirmationText}
            DiscardConfirmationAgreeText={translations.hardSorts!.discardChangesDialogAgreeButtonText}
            DiscardConfirmationDisagreeText={translations.hardSorts!.discardChangesDialogDisagreeButtonText}
        >
            {({ errors, values, touched, setFieldValue, setFieldTouched, setFieldError }) => {
                // eslint-disable-next-line react-hooks/rules-of-hooks
                const { boostsKeys, tieBreakerKeys } = useHardSortKeys(values);

                const handleBoostOrder = (event: DragEndEvent) => {
                    const { active, over } = event;
                    if (!over || active.id === over.id) return;
                    const updatedBoosts = arrayMove(values.hardSortBoosts, Number(active.id), Number(over.id));
                    setFieldValue('hardSortBoosts', updatedBoosts);
                };

                const handleSubSortOrder = (event: DragEndEvent) => {
                    const { active, over } = event;
                    if (!over || active.id === over.id) return;
                    const updatedSubSorts = arrayMove(values.hardSortTieBreaker, Number(active.id), Number(over.id));
                    setFieldValue('hardSortTieBreaker', updatedSubSorts);
                };

                return (
                    <FormWrapper>
                        {['boost', 'subsort'].map((value) => {
                            const boostData = value === 'boost' ? values.hardSortBoosts : values.hardSortTieBreaker;
                            return (
                                <React.Fragment key={value}>
                                    <FormActionSavebar
                                        discardButtonLabel={translations.hardSorts!.createFormDiscardChangesButtonLabel}
                                        submitButtonLabel={translations.hardSorts!.createFormSaveChangesButtonLabel}
                                        message={translations.hardSorts!.createFormActionSnackbarMessage}
                                        onDiscard={() => { appDispatch(setFormAction({ type: 'OPEN_DISCARD_DIALOG' })); }}
                                        isSaving={isSaving}
                                        open={formState.edited}
                                    />
                                    <Section>
                                        <SectionHeader>
                                            <Box>
                                                <SectionTitle>
                                                    {value === 'boost'
                                                        ? translations.hardSorts!.boostsGroupingTitle
                                                        : translations.hardSorts!.boostSubSortTitle
                                                    }
                                                </SectionTitle>
                                            </Box>
                                        </SectionHeader>
                                        <SectionContent>
                                            {boostData.length > 0 ? (
                                                <DragAndDrop
                                                    items={boostData.map((_: any, index: { toString: () => any; }) => ({ id: index.toString() }))}
                                                    layout='list'
                                                    onDragEnd={(event: DragEndEvent) =>
                                                        value === 'boost' ?
                                                            handleBoostOrder(event) :
                                                            handleSubSortOrder(event)
                                                    }
                                                >
                                                    <Boosts>
                                                        {boostData.map((boost: HardSort, index: number) =>
                                                            value === 'boost' ? (
                                                                <SortableBoost
                                                                    key={boostsKeys[index]}
                                                                    boost={boost}
                                                                    values={values}
                                                                    index={index}
                                                                    errors={errors}
                                                                    touched={touched}
                                                                    setFieldError={setFieldError}
                                                                    setFieldValue={setFieldValue}
                                                                    setFieldTouched={setFieldTouched}
                                                                />
                                                            ) : (
                                                                <SortableTieBreaker
                                                                    key={tieBreakerKeys[index]}
                                                                    boost={boost}
                                                                    index={index}
                                                                    values={values}
                                                                    errors={errors}
                                                                    touched={touched}
                                                                    setFieldValue={setFieldValue}
                                                                />
                                                            )
                                                        )}
                                                    </Boosts>
                                                </DragAndDrop>
                                            ) : (
                                                <NoData text={value === 'boost'
                                                    ? translations.hardSorts!.boostsNoBoostRulePlaceholder
                                                    : translations.hardSorts!.boostSubSortNoSubSortPlaceholder} />
                                            )}

                                            <Button
                                                variant='outlined'
                                                startIcon={<Icons.Add />}
                                                onClick={() => {
                                                    if (value === 'boost') {
                                                        setFieldValue('hardSortBoosts', [...values.hardSortBoosts, { ...newBoostInitialValue, operator: '=' }]);
                                                    } else {
                                                        setFieldValue('hardSortTieBreaker', [...values.hardSortTieBreaker, { ...newBoostInitialValue, direction: 'asc' },]);
                                                    }
                                                }}
                                            >
                                                {value === 'boost'
                                                    ? translations.hardSorts!.boostAddBoostingRuleButtonLabel
                                                    : translations.hardSorts!.boostSubSortAddSubSortButtonLabel
                                                }
                                            </Button>
                                        </SectionContent>
                                    </Section>
                                </React.Fragment>
                            );
                        })}
                    </FormWrapper>
                );
            }}
        </PageForm>
    );
};

export default HardSortsForm;
