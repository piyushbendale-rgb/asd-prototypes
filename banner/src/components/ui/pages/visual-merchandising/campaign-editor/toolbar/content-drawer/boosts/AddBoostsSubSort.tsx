import React, { useState } from 'react';
import { TextField } from '@mui/material';
import { FixedSizeList as List } from 'react-window';
import { getFieldStatsAction } from '@/store/fields/action';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import FieldRow from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/FieldRow';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction, setTabValidationStateAction } from '@/store/campaign-editor/action';
import { FormControl, FormControlWrapper, NoResult } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/styles/AddBoostsSubSortForm.style';

const AddBoostsSubSort: React.FC<
    {
        tabValue: 'BOOST' | 'SUBSORT';
        isBeaconBoostRule: boolean;
        setOpenDialog: (_value: boolean) => void;
    }
> = (
    {
        tabValue,
        isBeaconBoostRule,
        setOpenDialog
    }
) => {
        const [searchQuery, setSearchQuery] = useState('');
        const [visibleStartIndex, setVisibleStartIndex] = useState(0);
        const { fieldMapByKeyId, fields, fieldStats, beaconBoostFields } = useFields();
        const { childCampaignEditorFormState, currentCampaignIndex, parentCampaignEditorState, experimentLiveState } = useAppSelector((state: RootState) => state.campaignEditorState);
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const handleClose = () => setOpenDialog(false);

        const handleSubmit = async (fieldName: string) => {
            const boostsData = {
                field: fieldName,
                operator: tabValue === 'SUBSORT' ? '' : '=',
                operand: [],
                direction: tabValue === 'SUBSORT' ? 'asc' : ''
            };

            // Live validation: user is moving on to another rule while an existing one is still incomplete
            const existingBoosts = (
                experimentLiveState !== 'EMPTY'
                    ? childCampaignEditorFormState[currentCampaignIndex]?.boosts
                    : parentCampaignEditorState?.boosts
            ) ?? [];
            if (
                existingBoosts.some(boost => ['=', '!=', 'contains'].includes(boost.operator)
                    && !boost.operand.length)
            ) {
                appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.BOOSTS, true));
            }

            //TODO: To call search-api only when boost is valid, contains operand
            if (experimentLiveState !== 'EMPTY') {
                appDispatch(setChildCampaignEditorFormAction('BOOSTS', {
                    boosts: [...childCampaignEditorFormState[currentCampaignIndex]?.boosts, boostsData]
                }, true));
            } else {
                appDispatch(setParentCampaignEditorFormStateAction('BOOSTS', {
                    boosts: [...parentCampaignEditorState?.boosts, boostsData]
                }, true));
            }

            if (!fieldStats[fieldName]) {
                appDispatch(getFieldStatsAction(fieldName));
            }

            if (parentCampaignEditorState?.boosts.length === 0) {
                appDispatch(setTabValidationStateAction(CampaignEditorSettingsTypes.BOOSTS, false));
            }

            handleClose();
        };

        const filteredFields = (isBeaconBoostRule ? beaconBoostFields : fields).filter((id) => {
            const field = fieldMapByKeyId[id];
            const isUtilized =
                field.searchable ||
                field.displayed ||
                field.faceted ||
                field.comparable ||
                field.sorted ||
                field.highlighted;

            if (!isUtilized) return false;

            const trimmedQuery = searchQuery.trim().toLowerCase();
            if (trimmedQuery === '') {
                return true;
            }

            const normalizedFieldName = field.name.toLowerCase().replace(/\s+/g, ' ').trim();
            const normalizedDisplayName = field.displayName.toLowerCase().replace(/\s+/g, ' ').trim();
            return (
                normalizedFieldName.includes(trimmedQuery) ||
                normalizedDisplayName.includes(trimmedQuery)
            );
        }).sort((a, b) => {
            const nameA = fieldMapByKeyId[a].name.toLowerCase().replace(/\s+/g, ' ').trim();
            const nameB = fieldMapByKeyId[b].name.toLowerCase().replace(/\s+/g, ' ').trim();
            return nameA.localeCompare(nameB);
        });

        return (
            <Box>
                <Box data-dialog="body" sx={{ overflow: 'hidden !important' }}>
                    <FormControlWrapper>
                        <FormControl>
                            <TextField
                                fullWidth
                                size="small"
                                value={searchQuery}
                                placeholder={translations.campaignEditor!.boostAddBoostsSubSortDialogSearchPlaceholder}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </FormControl>
                        <Box>
                            {
                                filteredFields.length > 0
                                    ? (
                                        <List
                                            height={420}
                                            itemCount={filteredFields.length}
                                            itemSize={65}
                                            width="100%"
                                            onItemsRendered={({ visibleStartIndex }) =>
                                                setVisibleStartIndex(visibleStartIndex)
                                            }
                                        >
                                            {({ index, style }) => (
                                                <FieldRow
                                                    field={fieldMapByKeyId[filteredFields[index]]}
                                                    index={index}
                                                    style={style}
                                                    visibleStartIndex={visibleStartIndex}
                                                    searchQuery={searchQuery}
                                                    onSubmit={handleSubmit}
                                                    isBeaconBoostRule={isBeaconBoostRule}
                                                />
                                            )}
                                        </List>
                                    ) : (
                                        <NoResult>
                                            {translations.campaignEditor!.boostAddBoostsSubSortDialogNoResults}
                                        </NoResult>
                                    )
                            }
                        </Box>
                    </FormControlWrapper>
                </Box>
            </Box>
        );
    };

export default AddBoostsSubSort;
