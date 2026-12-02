import { RootState, useAppSelector } from '@/store';
import React, { MouseEvent, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Menu from '@/components/ui/application/top-nav/user-menu/Menu';
import { Avatar, IconButton } from '@/components/ui/application/top-nav/user-menu/styles/Index.style';

const UserMenu = () => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);
    const { authUser } = useAppSelector((state: RootState) => state.authState);

    return (
        <>
            <IconButton
                onClick={handleClick}
                aria-haspopup="true"
                aria-controls='account-menu'
                active={open}
                aria-expanded={open ? 'true' : 'false'}
                focusRipple={false}
                disableRipple
                disableFocusRipple
                disableTouchRipple 
            >
                <Avatar>
                    {((authUser?.firstName?.charAt(0) ?? '') + (authUser?.lastName?.charAt(0) ?? '')).toUpperCase()}
                </Avatar>
                {open ? <Icons.KeyboardArrowUp /> : <Icons.KeyboardArrowDown />}
            </IconButton>
            <Menu
                open={open}
                anchorEl={anchorEl}
                handleClose={handleClose}
            />
        </>
    );
};

export default UserMenu;
