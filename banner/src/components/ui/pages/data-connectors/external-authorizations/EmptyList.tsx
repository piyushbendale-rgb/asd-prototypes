import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { toggleConnectorSelectionDialogAction } from '@/store/external-authorizations/action';
import { Box } from '@/components/ui/pages/data-connectors/external-authorizations/style/EmptyList.style';

const EmptyList = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.externalAuthorizations!.emptyExternalAuthorizationTitle}
                </Typography>
                <Typography>
                    {translations.externalAuthorizations!.emptyExternalAuthorizationSubtitle}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant="outlined"
                onClick={() => appDispatch(toggleConnectorSelectionDialogAction(true))}
                data-automationtestid='emptylistbox-addbutton'
            >
                {translations.externalAuthorizations!.externalAuthorizationEmptyPageAddButton}
            </Button>
        </EmptyListBox>
    );
};

export default EmptyList;
