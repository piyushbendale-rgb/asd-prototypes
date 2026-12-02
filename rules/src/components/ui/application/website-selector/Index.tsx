import debounce from 'lodash/debounce';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import React, { MouseEvent, useEffect, useRef, useState } from 'react';
import TextField from '@/components/ui/common/elements/input/TextField';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { setKeywordAction, setSelectedWebsiteAction } from '@/store/websites/action';
import PopperComponent from '@/components/ui/application/website-selector/PopperComponent';
import VirtualizedList from '@/components/ui/application/website-selector/VirtualizedList';
import { AutocompleteCloseReason, InputAdornment, ClickAwayListener, Box } from '@mui/material';
import WebsiteSelectorSkeleton from '@/components/ui/application/website-selector/WebsiteSelectorSkeleton';
import { AddressBox, AutocompleteContainer, Container, Popper, Tooltip, WebsiteSelectButton, WebsiteTitle } from '@/components/ui/application/website-selector/styles/Index.style';

const WebsiteSelector: React.FC = () => {
	const { websites, selectedWebsite, isLoading, keyword } = useAppSelector((state: RootState) => state.websitesState);
	const appDispatch = useAppDispatch();
	const { translations } = useTranslation();
	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
	const [isPopperHovered, setIsPopperHovered] = useState(false);
	const websitesMapBySiteId = getWindowItem('websitesMapBySiteId');
	const handleClick = (event: MouseEvent<HTMLElement>) => setAnchorEl(anchorEl ? null : event.currentTarget);

	const handleClose = () => {
		if (anchorEl) anchorEl.focus();
		setAnchorEl(null);
		appDispatch(setKeywordAction(null));
	};

	const debouncedClose = useRef(
		debounce(() => {
			if (!isPopperHovered) {
				handleClose();
			}
		}, 500)
	).current;

	const handleWebsiteChange = (value: { label: string, id: string | number, }) => {
		const siteId = value.id.toString().split(' | ')[1];
		appDispatch(setSelectedWebsiteAction(siteId));
		appDispatch(trackUserflowEventAction('website_selection_changed', { siteId: siteId }, true));
		handleClose();
		window.location.reload();
	};

	const handleMouseEnterPopper = () => {
		setIsPopperHovered(true);
		debouncedClose.cancel();
	};

	const handleMouseLeavePopper = () => {
		setIsPopperHovered(false);
		debouncedClose();
	};

	// Cleanup debouncedClose on unmount
	useEffect(() => {
		return () => {
			debouncedClose.cancel();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<Container>
			<AddressBox>
				<WebsiteTitle>{translations.websiteSelector!.websiteLabel}</WebsiteTitle>
				<WebsiteSelectorSkeleton loading={isLoading}>
					<WebsiteSelectButton
						fullWidth
						disableFocusRipple
						disableRipple
						data-automationtestid='websiteSelector-button'
						onClick={handleClick}>
						<Tooltip title={`${selectedWebsite.name} (${selectedWebsite.id})`} placement='top'>
							<Box>
								<Box>
									<span>{selectedWebsite.name}</span>
									<span>({selectedWebsite.id})</span>
								</Box>
								{anchorEl ? <Icons.KeyboardArrowUp /> : <Icons.KeyboardArrowDown />}
							</Box>
						</Tooltip>
					</WebsiteSelectButton>
				</WebsiteSelectorSkeleton>
			</AddressBox>
			<Popper
				open={Boolean(anchorEl)}
				anchorEl={anchorEl}
				placement="bottom-start"
				onMouseEnter={handleMouseEnterPopper}
				onMouseLeave={handleMouseLeavePopper}
			>
				<ClickAwayListener onClickAway={handleClose}>
					<AutocompleteContainer>
						<Autocomplete
							open
							autoHighlight={false}
							disableListWrap
							multiple={false}
							forcePopupIcon={false}
							value={keyword === null ? null : { label: keyword, id: selectedWebsite.id + ' | ' + selectedWebsite.siteId }} //TODO: Visual representation will change once mockup is updated
							PopperComponent={PopperComponent}
							ListboxComponent={VirtualizedList}
							renderGroup={(params) => params as any}
							isOptionEqualToValue={(option, value) => option.id === value.id}
							renderOption={(props, option, state) => [props, option, state.index] as React.ReactNode}
							onClose={(_event: React.SyntheticEvent, reason: AutocompleteCloseReason) => reason === 'escape' && handleClose()}
							groupBy={(option) => option.label === selectedWebsite.name ? translations.websiteSelector!.currentLabel : translations.websiteSelector!.websitesLabel}
							options={websites
								.map((siteId) => ({
									label: websitesMapBySiteId?.[siteId]?.name ?? '',
									id: (websitesMapBySiteId?.[siteId]?.id ?? 0) + ' | ' + siteId
								}))
								.sort((a, b) => {
									const selectedName = selectedWebsite.name.toLowerCase();

									const aSelected = a.label.toLowerCase() === selectedName;
									const bSelected = b.label.toLowerCase() === selectedName;

									if (aSelected && !bSelected) return -1;
									if (!aSelected && bSelected) return 1;

									return a.label.localeCompare(b.label, undefined, {
										sensitivity: 'base'
									});
								})}
							filterOptions={(options, state) => {
								const keyword = state.inputValue.toLowerCase().trim();
								return options.filter(
									(option) =>
										option.label.toString().toLowerCase().includes(keyword) ||
										option.id.toString().toLowerCase().includes(keyword)
								);
							}}
							getOptionDisabled={(option) => option.id === selectedWebsite.siteId}
							onChange={(_event, value) => {
								const selectedValue = value as { label: string; id: string | number };
								if (selectedValue && typeof selectedValue === 'object') {
									handleWebsiteChange(selectedValue);
								}
							}}
							renderInput={(params) => (
								<TextField
									{...params}
									fullWidth
									autoFocus
									size="small"
									name="websites"
									variant="outlined"
									placeholder={translations.websiteSelector!.placeholder}
									data-automationtestid='websiteSelector-textfield'
									onInput={(e) => {
										const inputValue = (e.target as HTMLInputElement).value;
										appDispatch(setKeywordAction(inputValue.trim() === '' ? null : inputValue));
									}}
									InputProps={{
										...params.InputProps,
										startAdornment: (
											<InputAdornment position="start">
												<Icons.Search />
											</InputAdornment>
										),
									}}
								/>
							)}
						/>
					</AutocompleteContainer>
				</ClickAwayListener>
			</Popper>
		</Container >
	);
};

export default WebsiteSelector;
