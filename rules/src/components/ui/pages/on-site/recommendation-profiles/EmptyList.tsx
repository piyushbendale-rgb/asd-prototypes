import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import ConfirmDialog from '@/components/ui/common/action-dialog/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { createManyRecommendationAction } from '@/store/site-recommendation-profiles/action';
import { Box } from '@/components/ui/pages/on-site/recommendation-profiles/styles/EmptyList.style';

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
                    {translations.recommendationProfiles!.getStarted}
                </Typography>
                <Typography>
                    {translations.recommendationProfiles!.getStartedButtonDescription}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant='outlined'
                onClick={() => setOpenConfirmDialog(true)}
                data-automationtestid='emptylistbox-addbutton'
            >
                {translations.recommendationProfiles!.getStartedButtonLabel}
            </Button>
            <ConfirmDialog
                loading={isSaving}
                handleClose={handleClose}
                openDialog={openConfirmDialog}
                handleAction={handleCreateMany}
                title={translations.recommendationProfiles!.batchDialogTitle}
                disagreeText={translations.recommendationProfiles!.batchDialogActionButtonCancelLabel}
                agreeText={translations.recommendationProfiles!.batchDialogActionButtonAgreeLabel}
                confirmationText={translations.recommendationProfiles!.batchDialogConfirmationText} />
        </EmptyListBox>
    );
};

export default EmptyList;
