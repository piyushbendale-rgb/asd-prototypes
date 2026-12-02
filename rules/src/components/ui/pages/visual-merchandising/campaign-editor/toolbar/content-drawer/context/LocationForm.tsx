import * as React from 'react';
import { FormikHelpers } from 'formik';
import { isEmpty } from '@/utils/object';
import { useEffect, useState } from 'react';
import { InputAdornment } from '@mui/material';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoData from '@/components/ui/common/no-data-box/Index';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import SubmitButton from '@/components/ui/common/submit-button/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import TextHighlighter from '@/components/ui/common/text-highlighter/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { Location, locations, Region } from '@/components/ui/pages/visual-merchandising/campaign-create-dialog/campaign-locations';
import { FormData } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/ToolbarContent';
import { Tabs, TabPanel, Card, CardHeader, CardsContainer, CardSubtitle, TabsParent, TitleSearch, FormControl, NoLocationContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/context/styles/LocationForm.style';

const ContextLocationForm: React.FC<
    {
        handleDialogClose: () => void;
        isSaving: boolean;
        resetForm: FormikHelpers<FormData>['resetForm'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
    }
> = (
    {
        handleDialogClose,
        isSaving,
        resetForm,
        setFieldValue,
    }
) => {
        const { translations } = useTranslation();
        const [selectedTab, setSelectedTab] = useState(0);
        const { parentCampaignEditorState } = useAppSelector((state: RootState) => state.campaignEditorState);
        const [search, setSearch] = useState('');
        const [selectedLocationIds, setLocationIds] = useState<{ [id: number | string]: string }>({});
        const [checkIfSharedLocationId, setTabLocationMap] = useState<{ [id: string]: number }>({});
        const tabs: Region[] = ['US', 'Canada', 'Australia', 'Europe', 'All'];
        const [isDisabledTab, setIsDisabledTab] = useState<string[]>([]);
        const globalTriggers = parentCampaignEditorState?.triggers[0]?.data;

        const handleClose = () => {
            resetForm();
            handleDialogClose();
        };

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
            const updateSelectedLocationIds = { ...selectedLocationIds };
            /**
           * CASE 1: "Select All" option selected (id === 0)
           * ----------------------------------------------
           * - This is a special location (e.g., "US-0") that represents all locations for a region.
           * - If it's already selected, we remove all locations under that tab.
           * - If not selected, we add all locations under that tab, including "Select All".
           * - If there are no shared location IDs, we update the shared location map.
           */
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

                // If everything is selected under "Europe" tab, disable "Europe" tab
                if (tab === 'Europe' && !isLocationIdExist) {
                    // Check if all non-"Select All" locations are now selected
                    const allRegionLocations = locations['All'].filter(loc => loc.id !== 0);
                    const areAllSelected = allRegionLocations.every(loc => updateSelectedLocationIds[loc.id]);
                    if (areAllSelected) {
                        updateSelectedLocationIds['All-0'] = 'All'; // Restore "Select All"
                    }
                }

                // Update shared location mapping if none exist yet
                if (isEmpty(checkIfSharedLocationId)) setTabLocationMap(computeTabLocationIdMap());
            }

            /**
             * CASE 2: A regular location (not "Select All")
             * ----------------------------------------------
             * - If this location is already selected, remove it.
             * - Also remove any associated "Select All" entry across all tabs that included this shared location.
             */
            else if (updateSelectedLocationIds[id]) {
                delete updateSelectedLocationIds[id];
                tabs.forEach((tabKey: Region) => {
                    if (checkIfSharedLocationId[`${tabKey}-${id}`]) delete updateSelectedLocationIds[`${tabKey}-0`]; // Deselect "Select All" for affected region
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
            /**
             * CASE 3: A regular location is being newly selected
             * ---------------------------------------------------
             * - Simply mark it as selected under the current tab.
             */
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
            return updateLocations(updateSelectedLocationIds);
        };

        /*
          * Update locations based on the current selected location IDs.
          *
          * - We maintain a Set to ensure there are no duplicates.
          * - The result (updatedLocations) is used for updating Redux state.
          * - This function does not affect the local form state directly.
          */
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
            return updatedLocations;
        };

        const isLocationSelected = (
            locationObj: { id: any; name?: string; country?: string; },
            selectedLocationIds: { [x: string]: string;[x: number]: string; }, tab: string) => {
            const locationKey = locationObj.id === 0 ? `${tab}-${locationObj.id}` : locationObj.id;

            return (
                selectedLocationIds[locationKey] !== undefined
            );
        };

        // On load we need to re-calculate selected values for local state format
        useEffect(() => {
            /*
            * STEP 1: Extract initial selected locations from the parent campaign.
            *
            * - Locations are tied to the first trigger and cannot be modified in variations.
            * - Adding a new page does not affect the selected locations.
            * - We collect the location IDs into a Set for efficient lookup.
            */
            const initialLocations = parentCampaignEditorState?.triggers?.[0].data.locations ?? [];
            const selectedLocationIds = new Set(initialLocations.map(loc => loc.id));
            /*
             * STEP 2: Initialize local structures for tracking selected locations by region.
             *
             * - matchedLocations maps selected location IDs to their region keys (e.g., "US", "Canada").
             * - selectAllKeys keeps track of regions where all locations are selected.
            */
            const matchedLocations: Record<string, string> = {};
            const selectAllKeys: string[] = [];
            /*
            * STEP 3: Loop through all location regions and identify selected locations.
            *
            * - Each region (e.g., US, Canada) contains an array of location objects.
            * - For each region, we count how many locations are selected.
            * - If all locations (except the "Select All" option) are selected, we also mark the region as fully selected.
            */
            Object.entries(locations).forEach(([regionKey, regionLocations]) => {
                let selectedCount = 0;
                const disabledCountries = [];
                for (const location of regionLocations) {
                    if (selectedLocationIds.has(location.id)) {
                        matchedLocations[location.id] = regionKey;
                        selectedCount++;

                        // If from All Tab these countries are selected then remove the duplicate
                        if ([61, 62, 78].includes(location.id)) {
                            const countryName = location.id === 61 ? 'US' : location.id === 62 ? 'Canada' : 'Australia';
                            const currentCountryTab = locations[countryName];

                            currentCountryTab.forEach((location: Location) => {
                                if (matchedLocations[location.id]) {
                                    delete matchedLocations[location.id];
                                }
                            });
                            delete matchedLocations[`${countryName}-0`];
                            disabledCountries.push(countryName);
                        }
                    }
                }

                // If all locations in this region are selected (excluding "Select All" at index 0), mark the region as fully selected.
                if (selectedCount === regionLocations.length - 1 && regionLocations.length > 0) {
                    matchedLocations[`${regionKey}-0`] = regionKey;
                    selectAllKeys.push(regionKey);
                }
                setIsDisabledTab(disabledCountries);
            });

            setLocationIds(matchedLocations);
            if (isEmpty(checkIfSharedLocationId)) setTabLocationMap(computeTabLocationIdMap());
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        return (
            <>
                <Box data-dialog="body">
                    <TitleSearch>
                        <FormControl>
                            <label data-automationtestid='form-body-title'>
                                {translations.campaignEditor!.locationFormTitle}
                            </label>
                        </FormControl>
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
                            onChange={(_event: React.SyntheticEvent, newValue: number) => setSelectedTab(newValue)}
                            aria-label="locations tabs"
                        >
                            {tabs.map((tab: Region, index: number) => {
                                const filteredLocations = locations[tab].filter(locationObj => {
                                    const searchValue = search.toLowerCase();
                                    return locationObj.name.toLowerCase().includes(searchValue)
                                        || locationObj.country.toLowerCase().includes(searchValue);
                                });

                                return (
                                    <Tab
                                        key={index}
                                        data-automationtestid={`tab-menu-${index + 1}`}
                                        sx={{ textTransform: 'none', maxWidth: '100% !important' }}
                                        label={`${translations.campaignCreate![`locationTabLabel_${tab}`]} (${filteredLocations.length})`}
                                    />
                                );
                            })}
                        </Tabs>
                        <TabsParent>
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
                                            <TabPanel key={tabIndex} value={selectedTab} index={tabIndex}>
                                                <CardsContainer>
                                                    {filteredLocations.length > 0 ? (
                                                        filteredLocations.map((locationObj, index) => (
                                                            <Card
                                                                key={index}
                                                                id={`triggers.locations[${index}].name`}
                                                                isSelected={isLocationSelected(locationObj, selectedLocationIds, tab)}
                                                                isBlocked={isDisabledTab.includes(tab)}
                                                                data-automationtestid='form-card'
                                                                onClick={async () => {
                                                                    if (!isDisabledTab.includes(tab)) {
                                                                        const updatedLocations = await selectLocations(tab, locationObj.id);
                                                                        setFieldValue('locations', [...updatedLocations]);
                                                                    }
                                                                }}
                                                            >
                                                                <CardHeader
                                                                    isSelected={isLocationSelected(locationObj, selectedLocationIds, tab)}
                                                                    data-automationtestid='form-card-title'
                                                                    title={<TextHighlighter text={locationObj.name} keyword={search} />}
                                                                />
                                                                <CardSubtitle data-automationtestid='form-card-subtitle'>
                                                                    <TextHighlighter text={locationObj.country} keyword={search} />
                                                                </CardSubtitle>
                                                            </Card>
                                                        ))
                                                    ) : (
                                                        <NoLocationContainer>
                                                            <NoData text={translations.campaignEditor!.locationsFormNoData} />
                                                        </NoLocationContainer>
                                                    )}
                                                </CardsContainer>
                                            </TabPanel>
                                        );
                                    })
                                )
                            }
                        </TabsParent>
                    </Box>
                </Box>
                <Box data-dialog="action">
                    <Button
                        disabled={isSaving}
                        variant="outlined"
                        onClick={handleClose}
                        data-automationtestid="form-discardbutton"
                    >
                        {translations.campaignEditor!.contextSearchDiscardButtonLabel}
                    </Button>
                    <SubmitButton
                        isSaving={isSaving}
                        variant='contained'
                        disabled={isEmpty(selectedLocationIds)}
                        type='submit'
                        data-automationtestid="form-savebutton"
                    >
                        {globalTriggers?.locations.length === 0
                            ? translations.campaignEditor!.locationAddLocationButtonLabel
                            : translations.campaignEditor!.locationAddLocationSaveButtonLabel}
                    </SubmitButton>
                </Box>
            </>
        );
    };

export default ContextLocationForm;
