import theme from '@/components/theme';
import { MRT_Row } from 'material-react-table';
import React, { useMemo, useState } from 'react';
import { FieldSorts } from '@/models/FieldSorts';
import useColumnSize from '@/hooks/useColumnSize';
import Link from '@/components/ui/common/link/Index';
import { tableLayout } from '@/store/app-config/slice';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { openSnackbarAction } from '@/store/snackbar/action';
import DataTable from '@/components/ui/common/data-table/Index';
import { ProcessedError } from '@/store/responseHandling/action';
import { FieldSortsDirectionType } from '@/enums/field-sorts-type';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import { DisplayFieldSettings } from '@/models/DisplayFieldSettings';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import MenuAction from '@/components/ui/pages/display-settings/sorting/MenuAction';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import { RootState, useAppDispatch, useAppSelector, useFields, useTranslation } from '@/store';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { Suggestion, numberTypes, sortingSuggestions } from '@/components/ui/pages/display-settings/sorting/constants';
import { Grid, LabelBox, FieldBox, DataTableContainer, LinkContainer } from '@/components/ui/pages/display-settings/sorting/styles/SortingList.style';
import { createFieldSortsAction, getFieldSortsAction, reorderFieldSortsAction, setCurrentFieldSortsAction, setFormAction, setTableStateAction } from '@/store/field-sorts/action';

const handleSortIcon = (type: string = '', direction: string = '') => {
	let IconComponent;
	if (numberTypes.includes(type)) {
		IconComponent = direction === FieldSortsDirectionType.ASC ? Icons.SortInverted : Icons.Sort;
	} else {
		IconComponent = direction === FieldSortsDirectionType.DESC ? Icons.SortByZeta : Icons.SortByAlpha;
	}

	return <IconComponent sx={{ width: 16, height: 16 }} />;
};

const SortingList = () => {
	const appDispatch = useAppDispatch();
	const { translations } = useTranslation();
	const { fieldSorts, tableState } = useAppSelector((state: RootState) => state.fieldSortsState);
	const { fieldMapByKeyName, fieldMapByKeyId } = useFields();
	const searchSettings = useAppSelector((state: RootState) => state.searchSettingsState.searchSettings);
	const displayFieldSettings = useAppSelector((state: RootState) => state.displayFieldSettingsState.displayFieldSettings);
	const [loadingId, setLoadingId] = useState<string | null>(null);
	const getColumnSize = useColumnSize(tableLayout.OPTION_CELL_WIDTH);

	const onClickAddSuggestion = async (suggestion: Suggestion) => {
		try {
			setLoadingId(suggestion.label);
			const orderMaxNumber = fieldSorts.length > 0 ? fieldSorts.reduce((prev, current) => prev.order > current.order ? prev : current).order + 1 : 0;
			const fieldSort = new FieldSorts(suggestion?.fieldId ?? 0, fieldSorts ? orderMaxNumber : 0, suggestion.direction, suggestion.label);
			await appDispatch(createFieldSortsAction(fieldSort));
		} catch (error) {
			const { errorStringSet } = error as ProcessedError;
			appDispatch(openSnackbarAction('error', errorStringSet));
			appDispatch(getFieldSortsAction());
		} finally {
			setLoadingId(null);
		}
	};

	const handleReorderFieldSorts = async (data: FieldSorts[]) => {
		try {
			await appDispatch(reorderFieldSortsAction(data));
		} catch (error) {
			await appDispatch(getFieldSortsAction());
		}
	};

	const bestMatchData = [
		{
			label: searchSettings.relevanceLabel,
			field: translations.sorting!.searchspringRelevancy
		}
	];

	const sortingSuggestionData = useMemo(() => {
		return sortingSuggestions.map((suggestion: Suggestion) => {
			const displayFieldSettingsValue = displayFieldSettings[suggestion.displaySettingsField as keyof DisplayFieldSettings]?.replace(/^%|%$/g, '');
			const matchingField = fieldMapByKeyId[fieldMapByKeyName?.[displayFieldSettingsValue]];
			if (matchingField) {
				return {
					...suggestion,
					fieldId: matchingField.id ?? 0,
					coreMappingName: matchingField.name.length > 0 ? `${matchingField.displayName} (${matchingField.name})` : matchingField.displayName
				};
			}

			return suggestion;
		}).filter(({ fieldId, direction }) => !fieldSorts.some(fieldSort => fieldSort.fieldId === fieldId && direction === fieldSort.direction));
	}, [displayFieldSettings, fieldMapByKeyName, fieldSorts, fieldMapByKeyId]);

	const columnsBestMatch = [
		{
			accessorKey: 'label',
			header: translations.sorting!.listColumnSortingLabel,
			size: getColumnSize(0.48),
			Cell: ({ renderedCellValue }: { renderedCellValue: React.ReactNode }) => <LabelBox><Icons.LockOutlined /> <Box>{renderedCellValue}</Box></LabelBox>
		},
		{
			accessorKey: 'field',
			header: translations.sorting!.listColumnSortingFieldLabel,
			size: getColumnSize(0.48),
		},
		{
			accessorKey: 'option',
			header: translations.sorting!.listColumnOptionsLabel,
			size: tableLayout.OPTION_CELL_WIDTH,
			Cell: () => <MenuAction sortingId={null} />
		},
	];

	const columnsFieldSorts = [
		{
			accessorKey: 'label',
			header: translations.sorting!.listColumnSortingLabel,
			size: getColumnSize(0.48, 100), // 100px reduced for drag icon adjustment
			Cell: ({ row, renderedCellValue }: { row: { original: FieldSorts }, renderedCellValue: React.ReactNode }) => {
				return (
					<DataTableActionCell
						onClick={() => {
							appDispatch(setCurrentFieldSortsAction(row.original));
							appDispatch(setFormAction({ type: 'OPEN_EDIT_FORM' }));
						}}>
						{renderedCellValue}
					</DataTableActionCell>
				);
			},
		},
		{
			accessorKey: 'field',
			header: translations.sorting!.listColumnSortingFieldLabel,
			size: getColumnSize(0.48),
			Cell: ({ row }: { row: MRT_Row<FieldSorts> }) => {
				const { fieldId, direction } = row.original;
				const field = fieldMapByKeyId?.[fieldId];
				if (field) {
					const sortFieldLabel = field.name.length > 0 ? `${field.displayName} (${field.name})` : field.displayName;
					return (
						<FieldBox>
							<Box>
								{handleSortIcon(field.type, direction)}
							</Box>
							{sortFieldLabel}
						</FieldBox>
					);
				}
				return null;
			}
		},
		{
			accessorKey: 'option',
			header: translations.sorting!.listColumnOptionsLabel,
			size: tableLayout.OPTION_CELL_WIDTH,
			Cell: ({ row }: { row: MRT_Row<FieldSorts> }) => {
				const { id } = row.original;
				return (<MenuAction sortingId={id ?? 0} />);
			}
		},
	];

	const columnsSortingSuggestions = [
		{
			accessorKey: 'label',
			header: translations.sorting!.listColumnSuggestionsLabel,
			size: getColumnSize(0.48),
			Cell: ({ row }: { row: MRT_Row<Suggestion> }) => {
				const { label, displaySettingsField, coreMappingName } = row.original;
				const displayFieldSettingsValue = displayFieldSettings[displaySettingsField as keyof DisplayFieldSettings]?.replace(/^%|%$/g, '');
				const isValidSortSuggestion = displayFieldSettingsValue
					&& fieldMapByKeyName?.[displayFieldSettingsValue];

				return (
					<Box sx={{ display: 'flex', alignItems: 'center' }}>
						<Tooltip
							placement='top-start'
							title={
								!isValidSortSuggestion ? (
									<LinkContainer>
										<ReplaceStringKeyword
											inputText={translations.sorting!.emptySortFieldTooltipContent.replace(
												/__coreMappingsFieldname__/g,
												coreMappingName
											)}
											searchText='__LINK__'>
											<Link
												target='_blank'
												href={'/data-configurations/core-mappings'}
												label={translations.sorting!.emptySortFieldTooltipLink}
												showUnderline={true}
											/>
										</ReplaceStringKeyword>
									</LinkContainer>
								) : ''
							}
						>
							<span>
								<IconButton
									id="action-menu-button"
									onClick={() => onClickAddSuggestion(row.original)}
									disabled={!isValidSortSuggestion}
								>
									{loadingId === label
										? <CircularProgress size={20} style={{ margin: '2px' }} />
										: <Icons.AddCircleOutline />
									}
								</IconButton>
							</span>
						</Tooltip>
						<Box sx={{ color: displayFieldSettingsValue ? 'inherit' : theme.palette.action.disabled, ml: '8px' }}>
							{translations.sorting!.suggestedSortingLabelCellContent}{label}
						</Box>
					</Box>
				);
			}
		},
		{
			accessorKey: 'field',
			header: translations.sorting!.listColumnSortingFieldLabel,
			size: getColumnSize(0.48),
			Cell: ({ row }: { row: MRT_Row<Suggestion> }) => {
				const { direction, coreMappingName, type, displaySettingsField } = row.original;
				const displayFieldSettingsValue = displayFieldSettings[displaySettingsField as keyof DisplayFieldSettings]?.replace(/^%|%$/g, '');
				const isValidSortSuggestion = displayFieldSettingsValue
					&& fieldMapByKeyName?.[displayFieldSettingsValue];

				return (
					<FieldBox>
						<Box>
							{handleSortIcon(type, direction)}
						</Box>
						{isValidSortSuggestion ? (
							<Box>{coreMappingName}</Box>
						) : (
							<Tooltip
								placement='top-start'
								title={
									<LinkContainer>
										<ReplaceStringKeyword
											inputText={translations.sorting!.emptySortFieldTooltipContent.replace(/__coreMappingsFieldname__/g, coreMappingName)}
											searchText='__LINK__'>
											<Link
												target='_blank'
												href={'/data-configurations/core-mappings'}
												label={translations.sorting!.emptySortFieldTooltipLink}
												showUnderline={true}
											/>
										</ReplaceStringKeyword>
									</LinkContainer>
								}
							>
								<Icons.HelpOutline />
							</Tooltip>
						)}
					</FieldBox>
				);
			}
		},
		{
			accessorKey: 'option',
			header: '',
			size: tableLayout.OPTION_CELL_WIDTH,
			Cell: () => null,
		},
	];

	return (
		<Grid
			container
			spacing={1}
			data-automationtestid='list'
		>
			<DataTableContainer>
				<DataTable
					tableIndex={0}
					data={bestMatchData}
					columns={columnsBestMatch}
					tooltipTranslations={translations.application!.dataTable}
					onTableEvent={(_event) => {
						appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
					}}
				/>
				<DataTable
					tableIndex={1}
					data={fieldSorts}
					columns={columnsFieldSorts}
					enableRowOrdering={true}
					enablePagination={false}
					getReorderRowData={handleReorderFieldSorts}
					state={tableState}
					getTableState={
						async (activeId) =>
							await appDispatch(setTableStateAction(activeId))
					}
					tooltipTranslations={translations.application!.dataTable}
					onTableEvent={(_event) => {
						appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
					}}
				/>
				<DataTable
					tableIndex={2}
					data={sortingSuggestionData}
					columns={columnsSortingSuggestions}
					enablePagination={false}
					tooltipTranslations={translations.application!.dataTable}
					onTableEvent={(_event) => {
						appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
					}}
				/>
			</DataTableContainer>
		</Grid>
	);
};

export default SortingList;
