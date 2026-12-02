import { useState } from 'react';
import { Field } from '@/models/Field';
import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import Grid from '@/components/ui/common/elements/layout/Grid';
import DragAndDrop from '@/components/ui/common/drag-and-drop/Index';
import ActionButton from '@/components/ui/common/action-button/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import { setChildCampaignEditorFormAction, setParentCampaignEditorFormStateAction } from '@/store/campaign-editor/action';
import ToggleBox from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/filters/ToggleBox';
import { Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/filters/styles/CustomFilterOrder.style';

export type DisplayFacet = Field & { visible: boolean };

const CustomFilterOrder = () => {
    const appDispatch = useAppDispatch();
    const { fieldMapByKeyId, fieldMapByKeyName } = useFields();
    const { translations } = useTranslation();

    const productFacets = useSyncExternalWindowStore('campaign-productFacets');
    const {
        childCampaignEditorFormState,
        currentCampaignIndex,
        parentCampaignEditorState,
        experimentLiveState
    } = useAppSelector((state: RootState) => state.campaignEditorState);

    const currentCampaign = experimentLiveState !== 'EMPTY'
        ? childCampaignEditorFormState[currentCampaignIndex]
        : parentCampaignEditorState;

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (over === null) return;
        if (active.id !== over.id) {
            const items = displayFacets.map((facet: { key: any; }) => facet.key);
            let updatedFacets: DisplayFacet[] = JSON.parse(JSON.stringify(displayFacets));
            const oldIndex = items.indexOf(active.id.toString());
            const newIndex = items.indexOf(over.id.toString());
            updatedFacets = arrayMove(updatedFacets, oldIndex, newIndex);
            handleUpdateFacets(updatedFacets);
        }
    };

    const getDisplayFacets = (facetOrder: string[], reshuffle: boolean) => {
        const facetedFields = (productFacets || [])
            .map(f => fieldMapByKeyId[fieldMapByKeyName[f.field]])
            .filter(field => field?.faceted)
            .sort((a, b) => a.name.localeCompare(b.name));

        const updatedFacets: DisplayFacet[] = facetOrder?.length > 0 ? (() => {
            const mapped = facetedFields.map(f => ({
                ...f,
                visible: facetOrder.includes(f?.key),
            }));

            return reshuffle
                ? mapped.sort((a, b) => {
                    const indexA = facetOrder.indexOf(a.key);
                    const indexB = facetOrder.indexOf(b.key);
                    return (indexA === -1 ? Infinity : indexA) - (indexB === -1 ? Infinity : indexB);
                })
                : mapped;
        })()
            : facetedFields.map(f => ({ ...f, visible: true }));

        return updatedFacets;
    };

    const [displayFacets, setDisplayFacets] = useState(getDisplayFacets(currentCampaign.facetOrder, true));

    const handleSelectAll = () => handleUpdateFacets(displayFacets.map((facet) => ({ ...facet, visible: true })));

    const handleUpdateFacets = (facets: DisplayFacet[]) => {
        setDisplayFacets(facets);
        const updatedFacets = facets.filter((facet) => facet.visible === true).map((facet) => facet.key);
        if (experimentLiveState !== 'EMPTY') {
            appDispatch(setChildCampaignEditorFormAction('FILTERS', { facetOrder: updatedFacets }));
        } else {
            appDispatch(setParentCampaignEditorFormStateAction('FILTERS', { facetOrder: updatedFacets }));
        }
    };

    return (
        <Grid container>
            <Container>
                <ActionButton
                    onClick={handleSelectAll}
                    disabled={displayFacets.length === 0
                        || (displayFacets.length > 0 && displayFacets.every(filter => filter.visible))}
                >
                    {translations.campaignEditor!.filtersSelectAllCustomFilter}
                </ActionButton>
            </Container>
            <DragAndDrop
                items={displayFacets.map((facet) => ({ id: facet.key }))}
                onDragEnd={handleDragEnd}
                layout="list"
            >
                {displayFacets.map((facet, index) => {
                    return (
                        <ToggleBox
                            key={facet.key}
                            facet={facet}
                            index={index}
                            displayFacets={displayFacets}
                            updateFacets={handleUpdateFacets}
                        />
                    );
                })}
            </DragAndDrop>
        </Grid>
    );
};

export default CustomFilterOrder;
