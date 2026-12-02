import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { toggleOpenDialogAction } from '@/store/clusters/action';
import AdminButton from '@/components/ui/common/admin-button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import ClusterForm from '@/components/ui/pages/website-settings/site-information/ClusterForm';
import { Container, TabContentBox, ClusterContent, ClusterItem, DoneIcon, Dialog } from '@/components/ui/pages/website-settings/site-information/styles/ClusterManagement.style';

const ClusterManagement = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { clusters, clusterDesignations, openDialog } = useAppSelector((state: RootState) => state.clustersState);

    return (
        <>
            <TabContentBox>
                <Box>
                    <Typography data-automationtestid='content-title'>
                        {translations.clusters!.clusterSectionTitle}
                    </Typography>
                    <Typography data-automationtestid='content-subtitle'>
                        {translations.clusters!.clusterSectionSubTitle}
                    </Typography>
                </Box>
                <Box>
                    <AdminButton
                        variant='outlined'
                        data-automationtestid='addbutton'
                        onClick={() => appDispatch(toggleOpenDialogAction(true))}
                    >
                        {translations.clusters!.clusterAdminButtonText}
                    </AdminButton>
                </Box>
            </TabContentBox>
            <Container>
                <ClusterContent>
                    <Typography>{translations.clusters!.clusterContentHeaderTitle}</Typography>
                    <Box>
                        {clusters
                            .map((item) => {
                                const isSelected = clusterDesignations?.clusterIds?.includes(item.id);
                                return (
                                    <ClusterItem
                                        key={item.id}
                                        isSelected={isSelected}
                                    >
                                        <Box>{item.name}</Box>
                                        <Box>
                                            {
                                                isSelected
                                                && <DoneIcon>
                                                    {translations.clusters!.clusterDesignationsSelectedText}
                                                    <Icons.Done />
                                                </DoneIcon>
                                            }
                                        </Box>
                                    </ClusterItem>
                                );
                            })}
                    </Box>
                </ClusterContent>
            </Container>
            <Dialog
                open={openDialog}
                title={translations.clusters!.clusterFormHeaderTitle}
                onClose={() => appDispatch(toggleOpenDialogAction(false))}
            >
                <ClusterForm />
            </Dialog>
        </>
    );
};

export default ClusterManagement;
