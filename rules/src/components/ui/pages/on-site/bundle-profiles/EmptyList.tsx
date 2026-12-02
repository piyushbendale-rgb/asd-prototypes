import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import ConfirmDialog from '@/components/ui/common/action-dialog/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/on-site/bundle-profiles/styles/EmptyList.style';
import { createManyRecommendationAction } from '@/store/bundle-recommendation-profiles/action';

const EmptyList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [isSaving, setIsSaving] = React.useState<boolean>(false);
    const [openConfirmDialog, setOpenConfirmDialog] = React.useState<boolean>(false);

    const handleClose = () => setOpenConfirmDialog(false);

    const handleCreateMany = async () => {
        setIsSaving(true);
        await appDispatch(createManyRecommendationAction());
        setIsSaving(false);
    };

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.bundleProfiles!.getStartedTitle}
                </Typography>
                <Typography>
                    {translations.bundleProfiles!.getStartedButtonDescription}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant='outlined'
                onClick={() => setOpenConfirmDialog(true)}
                data-automationtestid='emptylistbox-addbutton'
            >
                {translations.bundleProfiles!.getStartedButtonLabel}
            </Button>
            <ConfirmDialog
                loading={isSaving}
                handleClose={handleClose}
                openDialog={openConfirmDialog}
                handleAction={handleCreateMany}
                title={translations.bundleProfiles!.batchDialogTitle}
                disagreeText={translations.bundleProfiles!.batchDialogActionButtonCancelLabel}
                agreeText={translations.bundleProfiles!.batchDialogActionButtonAgreeLabel}
                confirmationText={translations.bundleProfiles!.batchDialogConfirmationText}
            />
        </EmptyListBox>
    );
};

export default EmptyList;
