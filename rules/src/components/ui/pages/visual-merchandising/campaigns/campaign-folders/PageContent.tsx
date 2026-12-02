import debounce from 'lodash/debounce';
import Icons from '@/components/ui/common/elements/Icons';
import React, { useEffect, useRef, useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { setFormAction } from '@/store/campaign-folders/action';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import NewFolderButton from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import FolderList from '@/components/ui/pages/visual-merchandising/campaigns/campaign-folders/FolderList';
import FolderForm from '@/components/ui/pages/visual-merchandising/campaigns/campaign-folders/FolderForm';
import { Header, Dialog, Title, Button, Popper } from '@/components/ui/pages/visual-merchandising/campaigns/campaign-folders/styles/PageContent.style';

export const PageContent = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { formState } = useAppSelector((state: RootState) => state.campaignFoldersState);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const openPopover = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(anchorEl ? null : event.currentTarget);
    const openCreateForm = () => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
    const closeCreateForm = () => appDispatch(setFormAction({ type: formState.edited ? 'OPEN_DISCARD_DIALOG' : 'CLOSE_FORM' }));
    const [isPopperHovered, setIsPopperHovered] = useState(false);

    const closePopover = () => {
        if (anchorEl) anchorEl.focus();
        setAnchorEl(null);
    };

    const debouncedClose = useRef(
        debounce(() => {
            if (!isPopperHovered) {
                closePopover();
            }
        }, 500)
    ).current;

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
        <>
            <Button
                onClick={openPopover}
                variant='outlined'
                startIcon={<Icons.FolderOutlined />}
                endIcon={<Icons.ExpandMoreOutlined />}
                data-automationtestid="campaign-folder"
                aria-describedby={open ? 'folder-popper' : ''}
                active={open}
                disableRipple
            >
                {translations.campaign!.folders}
            </Button>
            <Popper
                open={open}
                anchorEl={anchorEl}
                id={open ? 'folder-popper' : ''}
                placement="bottom-start"
                onMouseEnter={handleMouseEnterPopper}
                onMouseLeave={handleMouseLeavePopper}
            >
                <ClickAwayListener onClickAway={closePopover}>
                    <>
                        <Header>
                            <Box>
                                <Title>
                                    {translations.campaign!.folders}
                                </Title>
                                <NewFolderButton
                                    onClick={openCreateForm}
                                    startIcon={<Icons.AddOutlined />}
                                >
                                    {translations.campaign!.newFolder}
                                </NewFolderButton>
                            </Box>
                        </Header>
                        <FolderList />
                    </>
                </ClickAwayListener>
            </Popper>
            <Dialog
                open={formState.openDialog}
                title={
                    formState.formType === 'create'
                        ? translations.campaign!.createFolderFormCreateTitle
                        : translations.campaign!.createFolderFormEditTitle
                }
                onClose={closeCreateForm}>
                <FolderForm />
            </Dialog>
        </>
    );
};

export default PageContent;
