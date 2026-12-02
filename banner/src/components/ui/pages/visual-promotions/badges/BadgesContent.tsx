import React from 'react';
import { emitEvent } from '@/hooks/useEventBus';
import Icons from '@/components/ui/common/elements/Icons';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import EmptyList from '@/components/ui/pages/visual-promotions/badges/EmptyList';
import BadgesList from '@/components/ui/pages/visual-promotions/badges/BadgesList';
import BadgesForm from '@/components/ui/pages/visual-promotions/badges/BadgesForm';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setBadgesActiveTabIndexAction, setFormAction } from '@/store/badges/action';
import { MAX_BADGES } from '@/components/ui/pages/visual-promotions/badges/constants';
import { TabContent, TabHeader, Dialog, PageButtonContainer, Tabs } from '@/components/ui/pages/visual-promotions/badges/styles/BadgeContent.style';

const BadgesContent: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const { formState, badgesActiveTabIndex, sectionBadges, badges } = useAppSelector((state: RootState) => state.badgesState);
    const locationTabs = Object.entries(sectionBadges);

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
        appDispatch(setBadgesActiveTabIndexAction(newValue));
    };

    const openCreateForm = () => {
        appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    };
    const closeForm = () => {
        appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    };

    return (
        <>
            {badges.length === 0
                ? <EmptyList />
                : <>
                    <TabHeader>
                        <Tabs
                            value={badgesActiveTabIndex}
                            onChange={handleTabChange}
                            aria-label='badges tabs'
                        >
                            {locationTabs.map(([location], index) => (
                                <Tab
                                    key={location}
                                    value={index}
                                    data-automationtestid={`${location}-tab`}
                                    label={translations.badges!.sectionLabel.replace(
                                        '__location__',
                                        location
                                            .split('/')[1]
                                            .replace(/-/g, ' ')
                                            .replace(/\b\w/g, (letter) => letter.toUpperCase())
                                    )}
                                />
                            ))}
                        </Tabs>
                    </TabHeader>
                    <TabContent>
                        <PageButtonContainer>
                            <Button
                                startIcon={<Icons.Add />}
                                variant="contained"
                                onClick={openCreateForm}
                                data-automationtestid='addbutton'
                                disabled={badges.length >= MAX_BADGES}
                            >
                                {translations.badges!.addBadgeButtonLabel}
                            </Button>
                        </PageButtonContainer>
                        {locationTabs.map(([location, badges], index) => (
                            <TabPanel
                                key={location}
                                value={badgesActiveTabIndex}
                                index={index}
                            >
                                <BadgesList
                                    location={location}
                                    badges={badges}
                                />
                            </TabPanel>
                        ))}
                    </TabContent>
                </>
            }
            <Dialog
                open={formState.openDialog}
                title={
                    formState.formType === 'create'
                        ? translations.badges!.createFormCreateTitle
                        : translations.badges!.createFormEditTitle
                }
                onClose={closeForm}
                TransitionProps={{
                    onExited: () => {
                        if (!formState.edited) {
                            emitEvent('URL_QUERY_REMOVE', ['editid']);
                        }
                    }
                }}
            >
                <BadgesForm />
            </Dialog>
        </>
    );
};

export default BadgesContent;
