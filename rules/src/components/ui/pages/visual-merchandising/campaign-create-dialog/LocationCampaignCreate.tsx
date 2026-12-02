import * as React from 'react';
import { useState } from 'react';
import { FormikHelpers } from 'formik';
import { useTranslation } from '@/store';
import { isEmpty } from '@/utils/object';
import { InputAdornment } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import TextHighlighter from '@/components/ui/common/text-highlighter/Index';
import { CampaignContextSelectFormData } from '@/store/campaign-editor/slice';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { locations, Region, Location } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/campaign-locations';
import { Tabs, Container, Country, TitleSearch, FormControl, NoLocationContainer, Card } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/styles/LocationCampaignCreate.style';

const LocationCampaignCreate: React.FC<
    {
        setFieldValue: FormikHelpers<CampaignContextSelectFormData>['setFieldValue'],
    }
> = (
    {
        setFieldValue
    }
) => {
        const { translations } = useTranslation();
        const [selectedTab, selectTab] = useState(0);
        const [selectedLocationIds, setLocationIds] = useState<{ [id: number | string]: string }>({});
        const [checkIfSharedLocationId, setTabLocationMap] = useState<{ [id: string]: number }>({});
        const tabs: Region[] = ['US', 'Canada', 'Australia', 'Europe', 'All'];
        const [isDisabledTab, setIsDisabledTab] = useState<string[]>([]);
        const [search, setSearch] = useState('');

        const computeTabLocationIdMap = (): { [id: string]: number } => {
            const sharedLocationIds: { [id: string]: number } = {};
            tabs.forEach((tab: Region) => {
                locations[tab].map((locationObj: Location) => {
                    sharedLocationIds[`${tab}-${locationObj.id}`] = locationObj.id;
                });
            });
            return sharedLocationIds;
        };

        const selectLocations = (tab: Region, id: number) => {
            const updateSelectedLocationIds = selectedLocationIds;
            if (id === 0) {
                const isLocationIdExist = updateSelectedLocationIds[`${tab}-${id}`] !== undefined;
                locations[tab].forEach(
                    (location: Location) => {
                        if (isLocationIdExist) {
                            delete updateSelectedLocationIds[location.id === 0 ? `${tab}-${id}` : location.id];
                        } else {
                            updateSelectedLocationIds[location.id === 0 ? `${tab}-${id}` : location.id] = tab;
                        }
                    }
                );

                if (tab === 'All') {
                    if (isLocationIdExist) {
                        setIsDisabledTab([]);
                        delete updateSelectedLocationIds['Europe-0'];
                    } else {
                        const disabledTabNames: Region[] = ['US', 'Canada', 'Australia'];
                        setIsDisabledTab(disabledTabNames);

                        updateSelectedLocationIds['Europe-0'] = 'All';
                        disabledTabNames.forEach((countryName: Region) => {
                            const currentCountryTab = locations[countryName];
                            delete updateSelectedLocationIds[`${countryName}-0`]; // Remove Select ALl from all country based region
                            currentCountryTab.forEach((location: Location) => {
                                if (updateSelectedLocationIds[location.id]) {
                                    delete updateSelectedLocationIds[location.id];
                                }
                            });
                        });
                    }
                }

                // If everything is selected under "Europe" tab, enable Select All for ALL
                if (tab === 'Europe' && !isLocationIdExist) {
                    // Check if all non-"Select All" locations are now selected
                    const allRegionLocations = locations['All'].filter(loc => loc.id !== 0);
                    const areAllSelected = allRegionLocations.every(loc => updateSelectedLocationIds[loc.id]);
                    if (areAllSelected) {
                        updateSelectedLocationIds['All-0'] = 'All'; // Restore "Select All"
                    }
                }
                if (isEmpty(checkIfSharedLocationId)) setTabLocationMap(computeTabLocationIdMap());
            }
            else if (updateSelectedLocationIds[id]) {
                delete updateSelectedLocationIds[id];
                tabs.forEach((tabKey: Region) => {
                    if (checkIfSharedLocationId[`${tabKey}-${id}`]) delete updateSelectedLocationIds[`${tabKey}-0`];
                });

                // If we are removing a country from All tab then enable back the country TAB
                if (tab === 'All' && [61, 62, 78].includes(id)) {
                    const countryName = id === 61 ? 'US' : id === 62 ? 'Canada' : 'Australia';

                    setIsDisabledTab(
                        (prev: string[]) => {
                            return prev.filter(tab => tab !== countryName);
                        }
                    );
                }
            }
            else {
                updateSelectedLocationIds[id] = tab;

                // Check if all non-"Select All" locations are now selected
                const allRegionLocations = locations[tab].filter(loc => loc.id !== 0);
                const areAllSelected = allRegionLocations.every(loc => updateSelectedLocationIds[loc.id]);

                if (areAllSelected) {
                    updateSelectedLocationIds[`${tab}-0`] = tab; // Restore "Select All"

                    if (tab === 'All') {
                        updateSelectedLocationIds['Europe-0'] = 'All';
                    }
                    if (tab === 'Europe') {
                        // If everything is selected under "Europe" tab, disable "Europe" tab
                        // Check if all non-"Select All" locations are now selected
                        const allRegionLocations = locations['All'].filter(loc => loc.id !== 0);
                        const areAllSelected = allRegionLocations.every(loc => updateSelectedLocationIds[loc.id]);

                        if (areAllSelected) {
                            updateSelectedLocationIds['All-0'] = 'All'; // Restore "Select All"
                        }
                    }
                }

                // If a country tab is selected from All Countries for the first time then disable country specific Tabs and remove all the states
                if (tab === 'All' && [61, 62, 78].includes(id)) {
                    const countryName = id === 61 ? 'US' : id === 62 ? 'Canada' : 'Australia';
                    const currentCountryTab = locations[countryName];

                    currentCountryTab.forEach((location: Location) => {
                        if (updateSelectedLocationIds[location.id]) {
                            delete updateSelectedLocationIds[location.id];
                        }
                    });

                    delete updateSelectedLocationIds[`${countryName}-0`];

                    setIsDisabledTab(prev => {
                        if (!isDisabledTab.includes(countryName)) {
                            return [...prev, countryName];
                        }
                        return prev;
                    });
                }
            }
            setLocationIds(updateSelectedLocationIds);
            updateLocations(updateSelectedLocationIds);
        };

        const updateLocations = (updateSelectedLocationIds: { [id: number | string]: string }) => {
            const updatedLocations: { id: number, subdivision: string, country: string }[] = [];
            const locationSelected = new Set();
            tabs.forEach((tab: Region) => {
                locations[tab].forEach((location: Location) => {
                    if (updateSelectedLocationIds[location.id] && !locationSelected.has(location.id)) {
                        updatedLocations.push({ id: location.id, subdivision: location.name, country: location.country });
                        locationSelected.add(location.id);
                    }
                });
            });
            setFieldValue('triggers.locations', updatedLocations);
        };

        return (
            <Box>
                <Typography data-automationtestid='form-body-title'>
                    {translations.campaignCreate!.locationFormTitle}
                </Typography>
                <TitleSearch>
                    <FormControl>
                        <TextField
                            id="search"
                            size="small"
                            name="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder={translations.campaignEditor!.locationFormPlaceholder}
                            autoFocus={true}
                            fullWidth
                            variant="outlined"
                            data-automationtestid='form-query-search'
                            InputProps={{
                                endAdornment: search
                                    && <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => setSearch('')}
                                        >
                                            <Icons.Close />
                                        </IconButton>
                                    </InputAdornment>
                            }}
                        />
                    </FormControl>
                </TitleSearch>
                <Box>
                    <Tabs
                        value={selectedTab}
                        onChange={(_event: React.SyntheticEvent, newValue: number) => selectTab(newValue)}
                        aria-label="locations tabs"
                    >
                        {
                            React.Children.toArray(tabs.map((tab: Region, index: number) => {
                                const filteredLocations = locations[tab].filter(locationObj => {
                                    const searchValue = search.toLowerCase();
                                    return locationObj.name.toLowerCase().includes(searchValue)
                                        || locationObj.country.toLowerCase().includes(searchValue);
                                });

                                return (
                                    <Tab
                                        data-automationtestid={`tab-menu-${index + 1}`}
                                        sx={{ textTransform: 'none', maxWidth: '100% !important' }}
                                        label={`${translations.campaignCreate![`locationTabLabel_${tab}`]} (${filteredLocations.length})`}
                                    />
                                );
                            }))
                        }
                    </Tabs>
                    {
                        React.Children.toArray(
                            tabs.map((tab: Region, tabIndex: number) => {
                                const filteredLocations = locations[tab].filter(locationObj => {
                                    const searchValue = search.toLowerCase();
                                    return (
                                        locationObj.name.toLowerCase().includes(searchValue) ||
                                        locationObj.country.toLowerCase().includes(searchValue)
                                    );
                                });

                                return (
                                    <TabPanel value={selectedTab} index={tabIndex}>
                                        <Container>
                                            {filteredLocations.length > 0 ? (
                                                React.Children.toArray(
                                                    filteredLocations.map((locationObj, index) => (
                                                        <Card
                                                            data-automationtestid='form-card'
                                                            id={`triggers.locations[${index}].name`}
                                                            onClick={() => !isDisabledTab.includes(tab) && selectLocations(tab, locationObj.id)}
                                                            isBlocked={isDisabledTab.includes(tab)}
                                                            isSelected={
                                                                selectedLocationIds[
                                                                locationObj.id === 0 ? `${tab}-${locationObj.id}` : locationObj.id
                                                                ] !== undefined
                                                            }
                                                            header={{
                                                                style: { padding: 0 },
                                                                title: (
                                                                    <TextHighlighter text={locationObj.name} keyword={search} />
                                                                )
                                                            }}
                                                        >
                                                            <Country>
                                                                <TextHighlighter text={locationObj.country} keyword={search} />
                                                            </Country>
                                                        </Card>
                                                    ))
                                                )
                                            ) : (
                                                <NoLocationContainer>
                                                    <NoData text={translations.campaignEditor!.locationsFormNoData} />
                                                </NoLocationContainer>
                                            )}
                                        </Container>
                                    </TabPanel>
                                );
                            })
                        )
                    }
                </Box>
            </Box>
        );
    };

export default LocationCampaignCreate;
