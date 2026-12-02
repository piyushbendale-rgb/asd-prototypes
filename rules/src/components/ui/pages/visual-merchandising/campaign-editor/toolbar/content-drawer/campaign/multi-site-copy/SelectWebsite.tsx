import FieldRow from './FieldRow';
import React, { useState } from 'react';
import { InputAdornment } from '@mui/material';
import { getWindowItem } from '@/store/windowStore';
import { FormikHelpers, FormikValues } from 'formik';
import { FixedSizeList as List } from 'react-window';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import EmptySelectedSites from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/multi-site-copy/EmptySelectedSites';
import { TextField, Container, SectionTitle, SelectionHeader, SelectionBox, SelectionRow, SelectedSiteBox, SelectedSiteName, FormControl, FormControlWrapper, NoResult } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/campaign/multi-site-copy/styles/SelectWebsite.style';

const MAX_COPY_SITE_LIMIT = 10;

type FormData = {
    activeTabIndex: number,
    campaignId: number,
    actions: string[],
    siteIds: string[],
    targetSiteCampaigns: Array<{
        siteId: string;
        campaignId: number | null;
        overwrite: boolean
    }>
};

const SelectWebsite: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        values: FormikValues;
    }
> = (
    {
        setFieldValue,
        values
    }
) => {
        const { translations } = useTranslation();
        const [searchQuery, setSearchQuery] = useState('');
        const [visibleStartIndex, setVisibleStartIndex] = useState(0);
        const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
        const { websites, selectedWebsite: { siteId: currentSiteId } } = useAppSelector((state: RootState) => state.websitesState);
        const handleEnterKeyDown = useKeyboardShortcutHandler({ bindings: [{ key: 'Enter', preventDefault: true }] });

        const filteredWebsites = websites.filter((siteId) => {
            const trimmedQuery = searchQuery.trim().toLowerCase();
            if (trimmedQuery === '') {
                return ![currentSiteId, ...values.siteIds].includes(siteId);
            }

            const normalizedFieldName = websitesMapBySiteId?.[siteId].name.toLowerCase().replace(/\s+/g, ' ').trim() || '';
            return ![currentSiteId, ...values.siteIds].includes(siteId) && normalizedFieldName.includes(trimmedQuery);
        });

        return (
            <Container>
                <SectionTitle>
                    {translations.campaignEditor!.copyCampaignSelectWebsiteSectionTitle}
                </SectionTitle>

                <SelectionRow>
                    <SelectionBox>
                        <SelectionHeader>
                            {translations.campaignEditor!.copyCampaignSelectWebsiteSiteListLabel}
                        </SelectionHeader>

                        <FormControlWrapper>
                            <FormControl>
                                <TextField
                                    fullWidth
                                    size="small"
                                    value={searchQuery}
                                    placeholder={translations.campaignEditor!.boostAddBoostsSubSortDialogSearchPlaceholder}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={handleEnterKeyDown}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Icons.SearchOutlined />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </FormControl>
                            <Box>
                                {filteredWebsites.length > 0 ? (
                                    <List
                                        height={398}
                                        itemCount={filteredWebsites.length}
                                        itemSize={65}
                                        width="100%"
                                        onItemsRendered={({ visibleStartIndex }) =>
                                            setVisibleStartIndex(visibleStartIndex)
                                        }
                                    >
                                        {({ index, style }) => (
                                            <FieldRow
                                                siteId={filteredWebsites[index]}
                                                index={index}
                                                style={style}
                                                visibleStartIndex={visibleStartIndex}
                                                searchQuery={searchQuery}
                                                isDisabled={values.siteIds.length >= MAX_COPY_SITE_LIMIT}
                                                onSubmit={(siteId: string) => {
                                                    if (values.siteIds.length >= MAX_COPY_SITE_LIMIT) return;
                                                    setFieldValue('siteIds', [...values.siteIds, siteId]);
                                                }}
                                            />
                                        )}
                                    </List>
                                ) : (
                                    <NoResult>
                                        {translations.campaignEditor!.boostAddBoostsSubSortDialogNoResults}
                                    </NoResult>
                                )}
                            </Box>
                        </FormControlWrapper>
                    </SelectionBox>

                    <SelectionBox>
                        <SelectionHeader isLimitReached={values.siteIds.length >= MAX_COPY_SITE_LIMIT}>
                            {values.siteIds.length >= MAX_COPY_SITE_LIMIT
                                ? translations.campaignEditor!.copyCampaignSelectedWebsiteMaxLimitLabel
                                : translations.campaignEditor!.copyCampaignSelectWebsiteSelectedSiteListLabel}
                        </SelectionHeader>
                        <Box sx={{ height: '442px', overflow: 'auto' }}>
                            {values.siteIds.length > 0
                                ? values.siteIds?.map((siteId: string) => (
                                    <SelectedSiteBox key={siteId}>
                                        <SelectedSiteName>
                                            {websitesMapBySiteId?.[siteId]?.name ?? ''}
                                        </SelectedSiteName>
                                        <IconButton
                                            sx={{ padding: 0 }}
                                            size='small'
                                            icon='RemoveOutlined'
                                            onClick={() =>
                                                setFieldValue(
                                                    'siteIds',
                                                    values.siteIds.filter((s: string) => s !== siteId)
                                                )
                                            }
                                        />
                                    </SelectedSiteBox>
                                ))
                                :
                                <EmptySelectedSites />
                            }
                        </Box>
                    </SelectionBox>
                </SelectionRow>
            </Container>
        );
    };

export default SelectWebsite;
