import isEqual from 'lodash/isEqual';
import theme from '@/components/theme';
import { Campaign } from '@/models/Campaign';
import { MouseEvent, SetStateAction } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import Chip from '@/components/ui/common/elements/data-display/Chip';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import ErrorConflict from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/ErrorConflict';
import { getCampaignConflictsAction, setActiveSearchContextAction, setParentCampaignEditorFormStateAction, shouldRestoreOrRemoveProductsAction } from '@/store/campaign-editor/action';
import { MainTrigger, Section, SectionSubtitle, SectionTitle, Triggers } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/PageSection.style';

const PagesSection: React.FC<
    {
        handleOpenDialog: React.Dispatch<any>,
    }
> = (
    {
        handleOpenDialog,
    }
) => {
        const { translations } = useTranslation();
        const {
            activeSearchContext,
            parentCampaignEditorState,
            uiLockState,
            campaignConflicts
        } = useAppSelector((state: RootState) => state.campaignEditorState);
        const { triggers } = parentCampaignEditorState;
        const { fields, fieldMapByKeyId } = useFields();
        const appDispatch = useAppDispatch();

        const handleOpenCreateDialog = () => handleOpenDialog({ type: 'OPEN_SEARCH_QUERY_DIALOG', payload: -1 });

        const handleSetCurrentTrigger = (e: MouseEvent<SVGSVGElement, globalThis.MouseEvent>, index: SetStateAction<any>) => {
            handleOpenDialog({ type: 'OPEN_SEARCH_QUERY_DIALOG', payload: index });
        };

        const computeTriggerType = (triggers: Campaign['triggers']) => {
            let f = 0, q = 0, qc = 0;
            triggers.forEach(({ data }: { data: Campaign['triggers'][0]['data'] }) => {
                if (data.queries.length > 0) {
                    q++;
                    if (data.queries[0].type === 'contains') qc++;
                }

                if (data.filters.length > 0)
                    f++;
            });


            return q > 0 && f > 0 ? CampaignTriggerType.MIXED
                : f > 0 ? CampaignTriggerType.FILTER
                    : q > 0 ?
                        qc === 0 ? CampaignTriggerType.SEARCH
                            : CampaignTriggerType.SEARCHCONTAINS
                        : CampaignTriggerType.BLANK;
        };

        const handleRemoveTrigger = (e: MouseEvent<SVGSVGElement, globalThis.MouseEvent>, index: SetStateAction<any>) => {
            const updatedTriggers = parentCampaignEditorState.triggers.filter((trigger, i) => i !== index);
            let newActiveIndex = activeSearchContext;

            if (activeSearchContext === index) {
                newActiveIndex = 0;
            } else if (activeSearchContext > updatedTriggers.length - 1) {
                newActiveIndex = updatedTriggers.length - 1;
            }
            appDispatch(setActiveSearchContextAction(newActiveIndex));

            appDispatch(setParentCampaignEditorFormStateAction('CONTEXT', {
                triggers: updatedTriggers,
                triggerType: computeTriggerType(updatedTriggers)
            }, true));
            appDispatch(shouldRestoreOrRemoveProductsAction());
            appDispatch(getCampaignConflictsAction());
        };

        const setCurrentContextQuery = (index: SetStateAction<any>) => appDispatch(setActiveSearchContextAction(index));

        return (
            <Section>
                <SectionTitle>{translations.campaignEditor!.contextCampaignContextFormLabel}</SectionTitle>
                <SectionSubtitle>{translations.campaignEditor!.contextCampaignContextFormDescription}</SectionSubtitle>

                {
                    triggers.map((trigger, index) => {
                        const { data } = trigger;
                        const { filters = [], queries = [] } = data;

                        // Generate descriptions for queries
                        const queryDescriptions = queries
                            .filter(({ value }: { value: string }) => Boolean(value))
                            .map(({ value, type }: { value: string; type: string }) =>
                                type === 'exact'
                                    ? translations.campaign!.tooltipContextQuerySearchFor.replace('__query__', value)
                                    : translations.campaign!.tooltipContextQuerySearch.replace('__query__', value)
                            );

                        // Generate descriptions for filters
                        const filterDescriptions = filters.map((filter: { field: any; value: any }) => {
                            let displayLabel = filter.field;
                            if (fields) {
                                const matchedField = fields.find((field) => fieldMapByKeyId[field].key === filter.field);
                                if (matchedField && fieldMapByKeyId[matchedField].displayName && fieldMapByKeyId[matchedField].displayName !== filter.field) {
                                    displayLabel = `${fieldMapByKeyId[matchedField].displayName} (${filter.field})`;
                                }
                            }
                            return `${displayLabel}: ${filter.value}`;
                        });

                        // Find conflict
                        let conflictIndex = -1;

                        campaignConflicts?.conflictErrors?.some((conflict: any, index) => {
                            const triggerValue = conflict.triggerValue;
                            const queryMatch = triggerValue.queries.length > 0 ? isEqual(triggerValue.queries, queries) : false;
                            const filterMatch = triggerValue.filters.length > 0 ? isEqual(triggerValue.filters, filters) : false;

                            if (queryMatch || filterMatch) {
                                conflictIndex = index;
                                return true;
                            }

                            return false;
                        });

                        const isCurrentConflict = conflictIndex !== -1;

                        // Combine query and filter descriptions
                        const triggerDetails = [...queryDescriptions, ...filterDescriptions]
                            .join(' ' + translations.campaign!.tooltipANDJoin + ' ');

                        return (
                            <Box key={index}>
                                {index === 0 ? (
                                    <>
                                        {
                                            isCurrentConflict
                                                ?
                                                <ErrorConflict
                                                    conflictData={triggerDetails}
                                                    currentPageIndex={index}
                                                    showRemove={triggers.length > 1}
                                                    onRemove={(e) => handleRemoveTrigger(e, index)}
                                                    setCurrentContextQuery={setCurrentContextQuery}
                                                    onEdit={(e) => handleSetCurrentTrigger(e, index)}
                                                    isLocked={uiLockState[CampaignEditorSettingsTypes.CONTEXT]}
                                                    campaignId={campaignConflicts?.conflictErrors?.[conflictIndex]?.existingCampaignID ?? 0}
                                                    campaignName={campaignConflicts?.conflictErrors?.[conflictIndex]?.existingCampaignName ?? ''}
                                                />
                                                :
                                                <MainTrigger
                                                    active={activeSearchContext === index}
                                                    locked={uiLockState[CampaignEditorSettingsTypes.CONTEXT]}
                                                    conflict={isCurrentConflict}
                                                    onClick={() => setCurrentContextQuery(index)}
                                                >
                                                    <Typography><EllipsisTooltip>{triggerDetails}</EllipsisTooltip></Typography>
                                                    <Box>
                                                        <Icons.EditOutlined
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                if (uiLockState[CampaignEditorSettingsTypes.CONTEXT]) return;
                                                                handleSetCurrentTrigger(e, index);
                                                            }}

                                                        />
                                                        {triggers.length > 1
                                                            && <Icons.RemoveCircleOutline
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    if (uiLockState[CampaignEditorSettingsTypes.CONTEXT]) return;
                                                                    handleRemoveTrigger(e, index);
                                                                }}
                                                                style={{ fill: theme.palette.red.dark2 }} />
                                                        }
                                                    </Box>
                                                </MainTrigger>
                                        }
                                    </>
                                ) : (
                                    <Triggers locked={uiLockState[CampaignEditorSettingsTypes.CONTEXT]}>
                                        <Chip label={translations.campaignEditor!.contextTriggersOr} />
                                        {
                                            isCurrentConflict ?
                                                <ErrorConflict
                                                    conflictData={triggerDetails}
                                                    campaignId={campaignConflicts?.conflictErrors?.[conflictIndex]?.existingCampaignID ?? 0}
                                                    campaignName={campaignConflicts?.conflictErrors?.[conflictIndex]?.existingCampaignName ?? ''}
                                                    onEdit={(e) => handleSetCurrentTrigger(e, index)}
                                                    onRemove={(e) => handleRemoveTrigger(e, index)}
                                                    showRemove={triggers.length > 1}
                                                    isLocked={uiLockState[CampaignEditorSettingsTypes.CONTEXT]}
                                                    setCurrentContextQuery={setCurrentContextQuery}
                                                    currentPageIndex={index}
                                                /> :
                                                <MainTrigger
                                                    active={activeSearchContext === index}
                                                    onClick={() => setCurrentContextQuery(index)}
                                                    conflict={isCurrentConflict}
                                                >
                                                    <Typography>{triggerDetails}</Typography>
                                                    <Box>
                                                        <Icons.EditOutlined
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                if (uiLockState[CampaignEditorSettingsTypes.CONTEXT]) return;
                                                                handleSetCurrentTrigger(e, index);
                                                            }}
                                                        />
                                                        <Icons.RemoveCircleOutline
                                                            style={{ fill: theme.palette.red.dark2 }}
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                if (uiLockState[CampaignEditorSettingsTypes.CONTEXT]) return;
                                                                handleRemoveTrigger(e, index);
                                                            }}
                                                        />
                                                    </Box>
                                                </MainTrigger>
                                        }
                                    </Triggers>
                                )
                                }
                            </Box>
                        );
                    })
                }
                <Button
                    size="small"
                    startIcon={<Icons.Add />}
                    disabled={uiLockState[CampaignEditorSettingsTypes.CONTEXT]}
                    variant="outlined"
                    onClick={() => handleOpenCreateDialog()}
                    sx={{ width: 'max-content', m: '16px auto 0 auto' }}
                >
                    {translations.campaignEditor!.conextApplyToAnotherPageButtonLabel}
                </Button>
            </Section >
        );

    };

export default PagesSection;
