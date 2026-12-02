import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import { InputAdornment, Autocomplete } from '@mui/material';
import Popper from '@/components/ui/common/elements/utils/Popper';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import { useTranslation, useSelectedWebsite, useFeaturePermissions } from '@/store';
import spotlightSearch from '@/components/ui/application/spotlight-navigation/index.json';
import ListItemText from '@/components/ui/common/elements/data-display/List/ListItemText';
import { Link, ListItem, TextField, FilterTabs, CloseIcon, AdminIcon } from '@/components/ui/application/spotlight-navigation/style/Index.style';

const MenuList: React.FC<
    {
        onClose: () => void
    }
> = (
    {
        onClose
    }
) => {
        const allCategory = 'all';
        const { translations } = useTranslation();
        const selectedWebsite = useSelectedWebsite();
        const { featurePermissions } = useFeaturePermissions();
        const [inputValue, setInputValue] = useState<string>('');
        const [selectedCategory, setSelectedCategory] = useState<string>(allCategory);
        const handleSearchKeyDown = useKeyboardShortcutHandler({ bindings: [{ key: 'Escape', preventDefault: true, stopPropagation: true, handler: onClose }] });

        return (
            <Autocomplete
                open
                disablePortal
                multiple={false}
                ListboxProps={{
                    style: {
                        maxHeight: 330,
                        overflow: 'auto',
                    },
                }}
                forcePopupIcon={false}
                inputValue={inputValue}
                filterOptions={(options) => options}
                getOptionDisabled={(option) => option.disableMenu}
                onChange={(_event, option) => {
                    if (!option) return;
                    if (option.disableMenu) return;
                    const url = option.path?.replace('__site__Id', selectedWebsite.siteId);
                    option.name === 'searchPreview' ? window.open(url, '_blank') : (window.location.href = url);
                    onClose();
                }}
                groupBy={(option) => translations.spotLightNavigation![option.category] || option.category}
                getOptionLabel={(option) => option.name}
                isOptionEqualToValue={(option, value) => option.name === value.name}
                onInputChange={(_event, newInputValue, reason) => reason === 'input' && setInputValue(newInputValue)}
                PopperComponent={(props) => <Popper {...props} placement='bottom-start' disablePortal />}
                options={
                    spotlightSearch.categories
                        .flatMap(({ category, menuList }) =>
                            (menuList ?? [])
                                .filter(({ name }) => inputValue.toLowerCase().trim().split(' ').every(word => translations.spotLightNavigation![name]?.toLowerCase().includes(word)))
                                .map(({ icon, name, path, disableMenu, isAdminOnly, showMarketingIcon, featurePermissions }: { icon: string, name: string, path: string, disableMenu?: boolean, isAdminOnly?: boolean, showMarketingIcon?: boolean, featurePermissions?: string }) => ({
                                    icon,
                                    name,
                                    path,
                                    disableMenu: disableMenu ?? false,
                                    isAdminOnly: isAdminOnly ?? false,
                                    showMarketingIcon: showMarketingIcon ?? false,
                                    featurePermissions: featurePermissions ?? '',
                                    category
                                }))
                        )
                        .filter((option) => selectedCategory === allCategory || option.category === selectedCategory)}
                renderInput={(params) => (
                    <>
                        <TextField
                            {...params}
                            fullWidth
                            autoFocus
                            placeholder={translations.spotLightNavigation!.spotLightSearchPlaceholder}
                            onKeyDown={handleSearchKeyDown}
                            InputProps={{
                                ...params.InputProps,
                                startAdornment: <InputAdornment position='start'><Icons.Search /></InputAdornment>,
                                endAdornment: <Tooltip title={translations.spotLightNavigation!.searchClearButtonTooltip} placement='top'><CloseIcon><Icons.Close onClick={() => setInputValue('')} /></CloseIcon></Tooltip>
                            }}
                        />
                        <FilterTabs
                            scrollButtons
                            variant='scrollable'
                            value={selectedCategory}
                            onChange={(_event, newValue) => setSelectedCategory(newValue)}
                        >
                            {spotlightSearch.categories.map(({ category }) => category)
                                .map((category) => (
                                    <Tab
                                        key={category}
                                        label={translations.spotLightNavigation![category]}
                                        value={category}
                                    />
                                ))}
                        </FilterTabs>
                    </>
                )}
                renderOption={(props, option) => {
                    const { key, ...restProps } = props;
                    const IconComponent = Icons[option.icon];

                    return (
                        <Link
                            href={option.disableMenu ? '' : option.path ? option.path.replace('__site__Id', selectedWebsite.siteId) : option.path}
                            isDisableMenu={option.disableMenu ?? false}
                            onClick={(e) => {
                                e.preventDefault();
                                if (option.disableMenu) {
                                    e.preventDefault();
                                    e.stopPropagation();
                                }
                            }}
                        >
                            <ListItem key={key} {...restProps} >
                                <IconComponent />
                                <ListItemText primary={translations.spotLightNavigation![option.name]} />
                                {option.isAdminOnly && (
                                    <AdminIcon>
                                        <Icons.LockOutlined />
                                    </AdminIcon>
                                )}
                                {
                                    option.featurePermissions
                                    && option.featurePermissions.split(',').every(
                                        (permission: string) => featurePermissions[permission] !== true
                                    )
                                    && option.showMarketingIcon === true
                                    && (
                                        <AdminIcon>
                                            <Icons.AddCircleOutlined />
                                        </AdminIcon>
                                    )
                                }
                            </ListItem>
                        </Link>
                    );
                }}
            />
        );
    };

export default MenuList;
