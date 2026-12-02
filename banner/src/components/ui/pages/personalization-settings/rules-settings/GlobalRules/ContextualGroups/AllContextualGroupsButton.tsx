import React, { useState } from 'react';
import { useTranslation } from '@/store';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Dialog } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/styles/PageContent.style';
import { FlexContainer, GroupContainer } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/styles/ContextualGroupsList.style';

export const MAX_GROUPS_TO_SHOW = 30;

const AllContextualGroupsButton: React.FC<
    {
        groups: string[];
    }
> = (
    {
        groups
    }
) => {
        const [openDialog, setOpenDialog] = useState<boolean>(false);
        const { translations } = useTranslation();
        const [startIndex, setStartIndex] = useState(0);

        if (groups.length < MAX_GROUPS_TO_SHOW) {
            return null;
        }

        return (
            <>
                <Button variant="outlined" onClick={() => setOpenDialog(true)}>
                    {
                        translations.personalizationSettings!.globalRulesContextualGroupsAndShowMoreButtonLabel.replace('__count__', (groups.length - MAX_GROUPS_TO_SHOW).toString())
                    }
                </Button>

                {openDialog && <Dialog
                    open={openDialog}
                    onClose={() => {
                        setOpenDialog(false);
                        setStartIndex(0);
                    }}
                    aria-hidden='false'
                    title={translations.personalizationSettings!.globalRulesContextualGroupsShowAllGroupsDialogTitle}
                >
                    <FlexContainer sx={{ p: '20px', justifyContent: 'flex-start', flexWrap: 'wrap' }}>
                        {groups.slice(0, startIndex + MAX_GROUPS_TO_SHOW).map((group, index) => (
                            <GroupContainer key={index}>
                                <Typography fontSize={14}>{group}</Typography>
                            </GroupContainer>
                        ))
                        }
                    </FlexContainer>
                    {(startIndex + MAX_GROUPS_TO_SHOW) <= groups.length &&
                        <Button variant='contained' onClick={() => setStartIndex(startIndex + MAX_GROUPS_TO_SHOW)} sx={{ m: '0 0 24px 24px' }}>
                            {
                                translations.personalizationSettings!.globalRulesContextualGroupsAndShowMoreButtonLabel
                                    .replace('__count__', (groups.length - startIndex - MAX_GROUPS_TO_SHOW).toString())
                            }
                        </Button>
                    }
                </Dialog>
                }
            </>
        );
    };

export default AllContextualGroupsButton;
