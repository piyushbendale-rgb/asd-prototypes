import { useState } from 'react';
import { UserRole } from '@/enums/user-roles';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import { toggleViewDetailModalAction } from '@/store/search-preview/action';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import ProductData from '@/components/ui/pages/search-preview/page-content/search-details-modal/ProductData';
import MatchesData from '@/components/ui/pages/search-preview/page-content/search-details-modal/MatchesData';
import { Title, TabsContainer, Dialog, TabWithIcon } from '@/components/ui/pages/search-preview/page-content/search-details-modal/styles/Index.style';

const SearchDetailsModal = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { previewProducts: { searchQuery, query }, isViewDetailModalOpen, selectedProduct } = useAppSelector((state: RootState) => state.searchPreviewState);
    const [activeTab, setActiveTab] = useState(0);

    return (
        <Dialog
            open={isViewDetailModalOpen}
            title={selectedProduct?.name}
            onClose={() => {
                setActiveTab(0);
                appDispatch(toggleViewDetailModalAction(false, null));
            }}
        >
            <Box sx={{ m: '8px 24px' }}>
                <SecuredRoleBasedAccess
                    orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}
                    fallback={
                        <>
                            <Title>
                                {`${translations.searchPreview!.viewDetailsMatchTitle} `}
                                <b>{`"${searchQuery}"`}</b>
                            </Title>
                            <MatchesData />
                        </>
                    }
                >
                    <>
                        {searchQuery !== '' && selectedProduct?.explain?.match ?
                            <>
                                <Title>
                                    {`${translations.searchPreview!.viewDetailsMatchTitle} `}
                                    <b>{`"${query?.corrected ?? searchQuery ?? ''}"`}</b>
                                </Title>
                                <TabsContainer>
                                    <Tabs
                                        value={activeTab}
                                        aria-label="filtering tabs"
                                        onChange={
                                            (_event: React.SyntheticEvent, newValue: number) =>
                                                setActiveTab(newValue)
                                        }
                                    >
                                        <Tab
                                            data-automationtestid='tab-menu-1'
                                            label={translations.searchPreview!.viewDetailMatchTab}
                                        />
                                        <TabWithIcon
                                            data-automationtestid='tab-menu-2'
                                            label={translations.searchPreview!.viewDetailProductTab}
                                            icon={<Icons.LockOutlined />}
                                            iconPosition='end'
                                        />
                                    </Tabs>
                                </TabsContainer>
                                <TabPanel value={activeTab} index={0}>
                                    <MatchesData />
                                </TabPanel>
                                <TabPanel value={activeTab} index={1}>
                                    <ProductData />
                                </TabPanel>
                            </>
                            : <ProductData />
                        }
                    </>
                </SecuredRoleBasedAccess>
            </Box>
        </Dialog>
    );
};

export default SearchDetailsModal;
