import React, { useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { useAppSelector, useTranslation, RootState } from '@/store';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { CampaignEditorSettingsTypes } from '@/enums/campaign-editor-navigation-types';
import LockableWrapper from '@/components/ui/pages/visual-merchandising/campaign-editor/LockableWrapper';
import BulkImport from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/BulkImport';
import AddProducts from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/AddedProducts';
import RemovedProducts from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/RemovedProducts';
import { Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/ToolbarContent.style';

const ToolbarContent = () => {
    const [value, setValue] = useState(0);
    const { translations } = useTranslation();
    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => setValue(newValue);
    const {
        allowedFeatures,
        uiLockState,
        childCampaignEditorFormState,
        currentCampaignIndex,
        experimentLiveState,
        parentCampaignEditorState
    } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { slots } = experimentLiveState !== 'EMPTY' ? childCampaignEditorFormState[currentCampaignIndex] : parentCampaignEditorState;

    return (
        <LockableWrapper isLocked={uiLockState[CampaignEditorSettingsTypes.PRODUCTS]} editableFields={true}>
            <Container>
                <Box>
                    <Tabs value={value} onChange={handleTabChange} aria-label="products tabs">
                        <Tab
                            value={0}
                            data-automationtestid='tab-menu-1'
                            label={translations.campaignEditor!.productsTabListProductsLabel}
                        />
                        {
                            allowedFeatures['remove-products']
                            && <Tab
                                value={1}
                                data-automationtestid='tab-menu-2'
                                label={translations.campaignEditor!.productsTabRemoveProductsLabel}
                            />
                        }
                        {
                            allowedFeatures['bulk-import']
                            && <Tab
                                value={2}
                                data-automationtestid='tab-menu-3'
                                disabled={slots?.length > 0}
                                label={translations.campaignEditor!.productsTabBulkImportLabel}
                            />
                        }
                    </Tabs>
                </Box>
                <TabPanel
                    isLocked={uiLockState[CampaignEditorSettingsTypes.PRODUCTS]}
                    value={value}
                    index={0}
                >
                    <AddProducts />
                </TabPanel>
                {
                    allowedFeatures['remove-products']
                    && <TabPanel isLocked={uiLockState[CampaignEditorSettingsTypes.PRODUCTS]} value={value} index={1}>
                        <RemovedProducts />
                    </TabPanel>
                }
                {
                    allowedFeatures['bulk-import']
                    && <TabPanel isLocked={uiLockState[CampaignEditorSettingsTypes.PRODUCTS]} value={value} index={2}>
                        <BulkImport />
                    </TabPanel>
                }
            </Container>
        </LockableWrapper>
    );
};

export default ToolbarContent;
