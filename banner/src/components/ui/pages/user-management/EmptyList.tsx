import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { setSiteUserFormAction } from '@/store/users/action';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/user-management/styles/EmptyList.style';

const EmptyList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.userManagement!.emptyUserManagementListTitle}
                </Typography>
                <Typography>
                    {translations.userManagement!.emptyUserManagementListSubtitle}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant="outlined"
                onClick={() => appDispatch(setSiteUserFormAction({ type: 'OPEN_CREATE_FORM' }))}
                data-automationtestid='emptylistbox-addbutton'
            >
                {translations.userManagement!.addUserManagementButtonLabel}
            </Button>
        </EmptyListBox>
    );
};

export default EmptyList;
