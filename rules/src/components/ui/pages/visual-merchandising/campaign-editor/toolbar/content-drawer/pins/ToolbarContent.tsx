import React, { useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { useAppSelector, useTranslation, RootState } from '@/store';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import LockableWrapper from '@/components/ui/pages/visual-merchandising/campaign-editor/LockableWrapper';
import PinnedProducts from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins/PinnedProducts';
import UnpinningConditions from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/pins/UnpinningConditions';
import { Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/ToolbarContent.style';

const ToolbarContent = () => {
    const [value, setValue] = useState(0);
    const { translations } = useTranslation();
    const { uiLockState } = useAppSelector((state: RootState) => state.campaignEditorState);
    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => setValue(newValue);

    return (
        <LockableWrapper isLocked={uiLockState[CampaignEditorSettingsTypes.PINS]} editableFields={true}>
            <Container>
                <Box>
                    <Tabs value={value} onChange={handleTabChange} aria-label="pins tabs">
                        <Tab
                            value={0}
                            data-automationtestid='tab-menu-1'
                            label={translations.campaignEditor!.pinsTabListProductsLabel}
                        />
                        <Tab
                            value={1}
                            data-automationtestid='tab-menu-2'
                            label={translations.campaignEditor!.pinsTabUnpinningConditionsLabel}
                        />
                    </Tabs>
                </Box>
                <TabPanel isLocked={uiLockState[CampaignEditorSettingsTypes.PINS]} value={value} index={0}>
                    <PinnedProducts />
                </TabPanel>
                <TabPanel isLocked={uiLockState[CampaignEditorSettingsTypes.PINS]} value={value} index={1}>
                    <UnpinningConditions />
                </TabPanel>
            </Container>
        </LockableWrapper >
    );
};

export default ToolbarContent;
