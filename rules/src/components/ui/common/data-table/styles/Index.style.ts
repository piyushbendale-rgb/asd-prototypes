import theme from '@/components/theme';
import { MRT_RowData, MRT_TableOptions } from 'material-react-table';

export const MaterialTableStyles = <T extends MRT_RowData>
	(
		options: Partial<MRT_TableOptions<T>>
			&
		{
			searchPlaceholder?: string
		},
		isSingleRow?: boolean
	) => (
	{
		muiTablePaperProps: {
			sx: {
				'& .MuiBox-root': {
					minHeight: '0',
					boxShadow: 'none',
					position: 'relative',
				},
				'& .MuiTableHead-root': {
					zIndex: '9',
					opacity: '1'
				},
				'& .MuiTableRow-head': {
					boxShadow: 'none',
				},
				'& .MuiTableRow-root th': {
					fontWeight: '500',
					lineBreak: 'normal'
				},
				'& .MuiTableRow-root td:first-of-type': {
					...(isSingleRow ?
						{
							cursor: 'not-allowed',
							button: {
								opacity: 0.4,
								pointerEvents: 'none',
							}
						} : {})
				},
				'& .MuiTableRow-root td:last-child': {
					...(options.enableColumnResizing ? { p: '0' } : {})
				},
				'& .MuiTableRow-root th:last-child': {
					...(options.enableColumnResizing ? { p: '0' } : {})
				},
				'& .MuiTable-root': {
					fontWeight: 'inherit',
					fontSize: 'inherit',
				},
				...(options.enableRowOrdering ? {
					'& .MuiTableHead-root .MuiTableRow-root th:first-of-type': {
						visibility: 'hidden',
						display: 'none'
					},
					'& .MuiTableHead-root .MuiTableRow-root th:nth-of-type(2)': {
						width: 'calc((var(--col-mrt_row_drag-size) + var(--header-name-size)) * 1px)',
						minWidth: 'calc((var(--col-mrt_row_drag-size) + var(--header-name-size)) * 1px)'
					},
					'& .MuiTableBody-root .MuiTableRow-root td:first-of-type': {
						'& .MuiButtonBase-root': {
							width: '100%',
							'& .MuiSvgIcon-root': {
								width: '16px',
								height: '16px'
							}
						}
					}
				} : {}),
				...(options.enableRowPinning ? {
					'& .MuiTableHead-root .MuiTableRow-root th:first-of-type': {
						visibility: 'hidden',
						display: 'none'
					},
					'.MuiTableCell-root .MuiIconButton-root[aria-label="Pin"]': {
						display: 'none'
					},
				} : {}),
				'& .MuiTableCell-root': {
					padding: '2px 17px',
					lineBreak: 'strict',
					whiteSpace: 'normal',
					overflowWrap: 'break-word',
				},
				'& .MuiTableRow-root:nth-of-type(odd) .MuiTableCell-root:after': {
					backgroundColor: '#E8F1FE !important' //TODO: Color not in pallatte
				},
				'& .MuiTableRow-root:nth-of-type(even) .MuiTableCell-root:after': {
					backgroundColor: '#E8F1FE !important' //TODO: Color not in pallatte
				},
				'& .MuiDivider-root': {
					borderWidth: '1px',
					borderRadius: '1px'
				},
				'& .Mui-ToolbarDropZone': {
					display: 'none'
				},
				'& .MuiTablePagination-root': {
					padding: '0',
					'& .MuiFormLabel-root': {
						fontSize: '12px',
						color: theme.palette.greyColor.dark3,
					},
					'& .MuiInputBase-root': {
						height: '20px',
						fontSize: '12px'
					},
					'& .MuiTypography-root': {
						fontSize: '12px'
					},
					'& .MuiMenuItem-root': {
						fontSize: '14px'
					},
				},
			},
		},
		muiDetailPanelProps: {
			sx: {
				height: '0px'
			},
		},
		muiTableBodyCellProps: {
			sx: {
				padding: '3px 17px',
				fontWeight: '400',
				'& .MuiBox-root': {
					boxShadow: 'none',
					fontWeight: 'inherit',
					fontSize: 'inherit'
				},
			}
		},
		muiSearchTextFieldProps: (props: any) => ({
			sx: {
				minWidth: '300px',
				marginBottom: '100px',
			},
			placeholder: options.searchPlaceholder,
			variant: 'outlined',
			InputProps: {
				sx: {
					width: '519px',
					p: '8px 8px 8px 12px !important',
					'& .MuiSvgIcon-root': {
						width: '24px',
						height: '24px',
						color: theme.palette.blueGrey.light,
						m: '0',
					},
					'& .MuiInputBase-input': {
						p: '0',
					}
				},
			},
			...props,
		}),
	}
);
