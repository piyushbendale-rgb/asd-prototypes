import theme from '@/components/theme';
import { SxProps } from '@mui/material';
import React, { ReactNode } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import Menu from '@/components/ui/common/elements/navigation/Menu/Index';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';

const ActionMenu: React.FC<
    {
        menuItems: {
            key: string
            children: string | ReactNode
            onClick: (_e: React.MouseEvent<HTMLButtonElement>) => void
            disabled?: boolean
        }[],
        onClose: () => void,
        open: boolean,
        anchorEl: null | HTMLElement,
        onClickActionBtn: (_e: React.MouseEvent<HTMLButtonElement>) => void,
        icon?: string,
        iconSx?: SxProps,
        disabled?: boolean,
        iconButtonTitle?: string,
    }
> = (
    {
        menuItems,
        onClose,
        open,
        anchorEl,
        onClickActionBtn,
        icon = 'MoreHoriz',
        iconSx = { color: theme.palette.black.dark2 },
        disabled,
        iconButtonTitle
    }
) => {
        return (
            <Box sx={{ margin: '0 auto' }}>
                <IconButton
                    tooltip={iconButtonTitle}
                    id="action-menu-button"
                    icon={icon}
                    aria-controls={open ? 'basic-menu' : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? 'true' : undefined}
                    onClick={onClickActionBtn}
                    sx={iconSx}
                    disabled={disabled}
                    data-automationtestid='actionMenu-iconButton'
                />
                <Menu
                    id="action-menu"
                    disableScrollLock
                    anchorEl={anchorEl}
                    open={open}
                    onClose={onClose}
                    MenuListProps={{
                        'aria-labelledby': 'table-filter-edit-menu'
                    }}
                    PaperProps={{
                        sx: {
                            border: `1px solid ${theme.palette.athos.custom08}`
                        }
                    }}
                    menuItems={menuItems}
                    data-automationtestid='actionMenu' />
            </Box>
        );
    };

export default ActionMenu;
