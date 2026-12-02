import { User } from '@/models/User';
import React, { ReactNode } from 'react';
import { UserRole } from '@/enums/user-roles';
import { MRT_Row } from 'material-react-table';
import useColumnSize from '@/hooks/useColumnSize';
import { tableLayout } from '@/store/app-config/slice';
import Box from '@/components/ui/common/elements/layout/Box';
import { UserManagementStatus } from '@/enums/user-management';
import DataTable from '@/components/ui/common/data-table/Index';
import { trackUserflowEventAction } from '@/store/user-flow/action';
import MenuAction from '@/components/ui/pages/user-management/MenuAction';
import DataTableHeader from '@/components/ui/common/data-table/DataTableHeader';
import DataTableActionCell from '@/components/ui/common/data-table/DataTableActionCell';
import { useTranslation, useAppSelector, RootState, useAppDispatch, useUser } from '@/store';
import { setCurrentSiteUserAction, setSiteUserFormAction, setSiteUserTableStateAction } from '@/store/users/action';
import { Grid, Container, Title, Text, ChipBox, ChipItem } from '@/components/ui/pages/user-management/styles/UserManagementList.style';

const UserManagementList: React.FC = () => {
    const currentUser = useUser();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { users, tableState } = useAppSelector((state: RootState) => state.usersState);
    const getColumnSize: (_percentage: number) => number = useColumnSize(tableLayout.OPTION_CELL_WIDTH);

    const columns = [
        {
            accessorKey: 'email',
            accessorFn: (row: User) => `${row.email} ${row.firstName} ${row.lastName}`,
            header: translations.userManagement!.listColumnEmailLabel,
            Header: <DataTableHeader text={translations.userManagement!.listColumnEmailLabel} />,
            size: getColumnSize(0.30),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            sortingFn: 'SortLexicographically',
            Cell: ({ row }: { row: MRT_Row<User>, renderedCellValue: ReactNode }) => {
                const { firstName, lastName, email, id } = row.original;
                const isCurrentUser = currentUser?.id === id;

                const content = (
                    <Container>
                        <Title>
                            {firstName} {lastName}
                        </Title>
                        <Text>{email}</Text>
                    </Container>
                );

                if (isCurrentUser) {
                    return content;
                }

                return (
                    <DataTableActionCell
                        onClick={() => {
                            appDispatch(setCurrentSiteUserAction(row.original));
                            appDispatch(setSiteUserFormAction({ type: 'OPEN_EDIT_FORM' }));
                        }}
                    >
                        {content}
                    </DataTableActionCell>
                );
            },
        },

        {
            accessorKey: 'acceptedInvite',
            accessorFn: (row: User) => row.invitationAcceptedAt !== null ? 1 : 0,
            header: translations.userManagement!.listColumnStatusLabel,
            Header: <DataTableHeader text={translations.userManagement!.listColumnStatusLabel} />,
            size: getColumnSize(0.20),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row }: { row: MRT_Row<User> }) => {
                const activeStatus = row.original.invitationAcceptedAt !== null
                    ? UserManagementStatus.ACTIVE
                    : UserManagementStatus.PENDING;

                return (
                    <Box sx={{ padding: '2px 17px' }}>
                        <ChipItem
                            label={translations.userManagement?.[`userManagementListStatus-${activeStatus}`]}
                            chipType={activeStatus === UserManagementStatus.ACTIVE
                                ? 'active'
                                : 'pending'
                            }
                        />
                    </Box>
                );
            },
        },

        {
            accessorKey: 'accessLevels',
            header: translations.userManagement!.listColumnAccessLevelsLabel,
            Header: <DataTableHeader text={translations.userManagement!.listColumnAccessLevelsLabel} />,
            size: getColumnSize(0.30),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row }: { row: MRT_Row<User> }) => {
                return (
                    <ChipBox>
                        {
                            row.original.roles?.filter(
                                (role) =>
                                    role === UserRole.ROLE_ANALYST ||
                                    role === UserRole.ROLE_BILLING
                            )
                                .map((role, index) => {
                                    return (
                                        <ChipItem
                                            key={`${role}-${index}`}
                                            label={`${translations.userManagement![`accessLevels-${role}`]}`}
                                            chipType="analyst"
                                        />
                                    );
                                })
                        }
                    </ChipBox>

                );
            },
        },

        {
            accessorKey: 'createdAt',
            header: translations.userManagement!.listColumnDateAddedLabel,
            Header: <DataTableHeader text={translations.userManagement!.listColumnDateAddedLabel} />,
            size: getColumnSize(0.20),
            minSize: tableLayout.MIN_CELL_WIDTH,
            maxSize: tableLayout.MAX_CELL_WIDTH,
            Cell: ({ row }: { row: MRT_Row<User> }) => {
                const { createdAt } = row.original;
                return (
                    <Title>
                        {createdAt?.split('T')[0]}
                    </Title>
                );
            },
        },

        {
            accessorKey: 'option',
            header: translations.userManagement!.listColumnOptionsLabel,
            size: tableLayout.OPTION_CELL_WIDTH,
            minSize: tableLayout.MIN_CELL_WIDTH,
            enableSorting: false,
            enableColumnFilter: false,
            Cell: ({ row }: { row: MRT_Row<User> }) => {
                const userId = row.original.id ?? 0;
                const isCurrentUser = currentUser?.id === userId;
                if (isCurrentUser) {
                    return null;
                }
                return <MenuAction userId={userId} />;
            },
        },
    ];

    return (
        <Grid
            container
            spacing={1}
            data-automationtestid='list'
        >
            <Box>
                <DataTable
                    columns={columns}
                    data={users}
                    enableSorting={true}
                    enableGlobalFilter={true}
                    enableColumnResizing={true}
                    state={tableState}
                    getTableState={
                        async (activeId, pagination, sorting) =>
                            await appDispatch(setSiteUserTableStateAction(activeId, pagination, sorting))
                    }
                    searchPlaceholder={translations.userManagement!.searchPlaceholder}
                    tooltipTranslations={translations.application!.dataTable}
                    onTableEvent={(_event) => {
                        appDispatch(trackUserflowEventAction(_event.type, _event.attributes));
                    }}
                />
            </Box>
        </Grid>
    );
};

export default UserManagementList;
