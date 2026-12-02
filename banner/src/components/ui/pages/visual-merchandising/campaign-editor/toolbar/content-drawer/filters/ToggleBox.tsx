import React from 'react';
import { CSS } from '@dnd-kit/utilities';
import { useSortable } from '@dnd-kit/sortable';
import Icons from '@/components/ui/common/elements/Icons';
import Typography from '@/components/ui/common/elements/layout/Typography';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import VisibilityToggleBox from '@/components/ui/common/visibility-toggle-box/Index';
import { DisplayFacet } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/filters/CustomFilterOrder';
import { DragWrapper } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/filters/styles/ToolbarContent.style';

const ToggleBox: React.FC<
    {
        facet: DisplayFacet;
        index: number;
        displayFacets: DisplayFacet[];
        updateFacets: (_facets: DisplayFacet[]) => void;
    }
> = (
    {
        facet,
        index,
        displayFacets,
        updateFacets,
    }
) => {
        const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
            id: facet.key,
            transition: {
                duration: 500,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            },
            animateLayoutChanges: () => false,
        });

        //TODO: To use this styling inside a common component
        const baseStyle = CSS.Transform.toString(transform) ?? '';
        const transformStyle = baseStyle.includes('scaleY(')
            ? baseStyle.replace(/scaleY\([^)]+\)/, 'scaleY(1)')
            : baseStyle;

        return (
            <DragWrapper
                key={facet.key}
                ref={setNodeRef}
                style={
                    {
                        transform: transformStyle,
                        transition,
                    }
                }
                {...attributes}
            >
                <VisibilityToggleBox
                    onClick={() => {
                        const updatedFacets: DisplayFacet[] = [...displayFacets];
                        updatedFacets[index] = {
                            ...updatedFacets[index],
                            visible: !updatedFacets[index].visible,
                        };
                        updateFacets(updatedFacets);
                    }}
                    isVisible={facet.visible}>
                    <IconButton aria-label="drag" sx={{ cursor: 'move' }}  {...listeners}>
                        <Icons.DragIndicator />
                    </IconButton>
                    <Typography>
                        <EllipsisTooltip>
                            {facet.displayName} &nbsp; ({facet.name})
                        </EllipsisTooltip>
                    </Typography>
                </VisibilityToggleBox>
            </DragWrapper>
        );
    };

export default ToggleBox;
