import React, { MouseEvent, useState } from 'react';
import Menu from '@/components/ui/application/top-nav/support-menu/Menu';
import { IconButton } from '@/components/ui/application/top-nav/support-menu/styles/Index.style';

const SupportMenu = () => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    return (
        <>
            <IconButton
                icon='HelpOutline'
                onClick={handleClick}
                aria-haspopup="true"
                aria-controls='account-menu'
                aria-expanded={open ? 'true' : 'false'}
                active={open}
            />
            <Menu
                open={open}
                anchorEl={anchorEl}
                handleClose={handleClose}
            />
        </>
    );
};

export default SupportMenu;
