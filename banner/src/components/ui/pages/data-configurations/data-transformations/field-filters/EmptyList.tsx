import React from 'react';
import { UserRole } from '@/enums/user-roles';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import SecuredRoleBasedAccess from '@/components/ui/HOC/secured-role-based-access/Index';
import { setCurrentFieldFilterAction, setFormAction } from '@/store/field-filters/action';
import { BoxContainer, Box } from '@/components/ui/pages/data-configurations/data-transformations/field-filters/styles/EmptyList.style';

const EmptyList = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    const handleClick = () => {
        appDispatch(setCurrentFieldFilterAction(null));
        appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    };

    return (
        <BoxContainer>
            <EmptyListBox data-automationtestid='emptylistbox'>
                <Icons.ComputerAdd />
                <Box>
                    <Typography>
                        {translations.fieldFilters!.emptyListTitle}
                    </Typography>
                    <Typography>
                        {translations.fieldFilters!.emptyListSubtitle}
                    </Typography>
                </Box>
                <SecuredRoleBasedAccess orgRoles={[UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER]}>
                    <Button
                        startIcon={<Icons.Add />}
                        variant="outlined"
                        onClick={handleClick}
                        data-automationtestid='emptylistbox-addbutton'
                    >
                        {translations.fieldFilters!.addFilterButtonLabel}
                    </Button>
                </SecuredRoleBasedAccess>
            </EmptyListBox>
        </BoxContainer>
    );
};

export default EmptyList;
