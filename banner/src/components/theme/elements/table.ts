// PROTOTYPE: modified from management-console@01ecf895d — even rows striped grey (greyColor.light5) instead of
// pale blue (athos.custom04): blue is the action colour (reviewer, 2026-12-03).
import { Theme } from '@mui/material/styles';

const table = {
	MuiTableContainer: {
		styleOverrides: {
			root: {
				marginTop: '10px',
				overflow: 'hidden',
			},
		}
	},
	MuiPaper: {
		styleOverrides: {
			root: {
				boxShadow: 'none',
				display: 'grid',
			},
		},
	},
	MuiTableHead: {
		styleOverrides: {
			root: ({ theme }: { theme: Theme }) => ({
				borderBottom: `1px solid ${theme.palette.athos.custom08}`
			})
		}
	},
	MuiTableCell: {
		styleOverrides: {
			root: ({ theme }: { theme: Theme }) => ({
				fontSize: '14px',
				minHeight: '40px',
				fontWeight: '400',
				padding: '2px 17px',
				borderBottom: 'none',
				color: theme.palette.athos.custom02,
			})
		}
	},
	MuiTableBody: {
		styleOverrides: {
			root: ({ theme }: { theme: Theme }) => ({
				'& tr:nth-of-type(odd):not([data-pinned="true"]):not(.Mui-TableBodyCell-DetailPanel) > td': {
					backgroundColor: theme.palette.greyColor.contrastText,
					'&:after': {
						backgroundColor: theme.palette.greyColor.contrastText
					}
				},
				'& tr:nth-of-type(even):not([data-pinned="true"]):not(.Mui-TableBodyCell-DetailPanel) > td': {
					backgroundColor: theme.palette.greyColor.light5,
					'&:after': {
						backgroundColor: theme.palette.greyColor.light5,
					}
				},
				'& .blinking.MuiTableCell-root:not([data-pinned="true"]):not(.Mui-TableBodyCell-DetailPanel)': {
					'@keyframes highlight': {
						'0% 100%': { backgroundColor: 'inherit' },
						'25%, 50%, 75%': { backgroundColor: theme.palette.blueGrey.light5 },
					},
					animationDelay: '1000ms',
					animationName: 'highlight',
					animationDuration: '1500ms',
					animationTimingFunction: 'ease-out',
					'&::after': {
						backgroundColor: 'inherit',
					},
				},
				'& tr.Mui-TableBodyCell-DetailPanel > td': {
					minHeight: '520px',
					backgroundColor: '#F2F3FD', //TODO: color not in palette
					'.MuiCollapse-root': {
						width: '100%',
						'.ace_selection': {
							background: '#ffe69b !important'  //TODO: color not in palette
						},
					}
				},
			}),
		},
	}
};

export default table;
