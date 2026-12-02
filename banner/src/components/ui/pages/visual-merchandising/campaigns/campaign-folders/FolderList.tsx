import * as React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { CampaignFolderType } from '@/enums/campaigns-folder-type';
import { setCurrentCampaignFolderAction } from '@/store/campaign-folders/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import ListItemIcon from '@/components/ui/common/elements/data-display/List/ListItemIcon';
import ListItemText from '@/components/ui/common/elements/data-display/List/ListItemText';
import MenuAction from '@/components/ui/pages/visual-merchandising/campaigns/campaign-folders/MenuAction';
import { List, ListItemButton, Divider } from '@/components/ui/pages/visual-merchandising/campaigns/campaign-folders/styles/FolderList.style';

const FolderList = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { campaignFolders, currentCampaignFolder } = useAppSelector((state: RootState) => state.campaignFoldersState);

    const folders = Array.from(campaignFolders?.values() ?? []);
    const sortedFolderArray = folders.length > 0
        ? [folders[0], ...folders.slice(1).sort((a, b) => (a.name).localeCompare(b.name))]
        : [];

    return (
        <List>
            {
                sortedFolderArray.map((folder) => {
                    const IconComponent = Icons[
                        folder.type === CampaignFolderType.UNCATEGORIZED_FOLDER
                            ? 'FlipToFrontOutlined'
                            : 'FolderOutlined'
                    ];
                    return (
                        <>
                            <ListItemButton
                                key={folder.name}
                                disableRipple
                                data-automationtestid={folder.type}
                                isActive={currentCampaignFolder?.id === folder.id}
                                onClick={() => appDispatch(setCurrentCampaignFolderAction(folder))}
                            >
                                <ListItemIcon>
                                    <IconComponent />
                                </ListItemIcon>
                                <ListItemText
                                    primary={`${translations.campaign![folder.name] ?? folder.name} 
                                        (${folder.campaignIds.length ?? 0})`}
                                />
                                {/* Disable Ripple Effect by stopping propagation of event to parent */}
                                <Box
                                    onMouseDown={(e) => e.stopPropagation()}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {folder.id && folder.id !== -1 && <MenuAction campaignFolderId={folder.id} />}
                                </Box>
                            </ListItemButton>
                            {folder.type === CampaignFolderType.UNCATEGORIZED_FOLDER && <Divider />}
                        </>
                    );
                })
            }
        </List>
    );
};

export default FolderList;
