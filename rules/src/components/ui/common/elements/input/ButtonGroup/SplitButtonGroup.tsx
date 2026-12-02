import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import ButtonGroup from '@/components/ui/common/elements/input/ButtonGroup';
import MenuList from '@/components/ui/common/elements/navigation/Menu/MenuList';
import { ButtonGroupProps, ClickAwayListener, Grow, Paper, Popper, SxProps, Theme } from '@mui/material';

const SplitButtonGroup: React.FC<
    ButtonGroupProps & {
        href?: string
        options: string[]
        className?: string
        ariaLabel: string
        openState: boolean
        disabled?: boolean
        sx?: SxProps<Theme>
        onClick: (_event: React.MouseEvent<HTMLButtonElement>) => void
        handleClick: (_event: React.MouseEvent<HTMLButtonElement>) => void
    }
> = (
    {
        ...splitButtonProps
    }
) => {
        const { options, ariaLabel, size, variant, sx, openState, handleClick } = splitButtonProps;

        // State & Variables
        const [open, setOpen] = React.useState(openState);
        const anchorRef = React.useRef<HTMLDivElement>(null);
        const [selectedIndex, setSelectedIndex] = React.useState(1);

        const handleMenuItemClick = (index: number) => {
            setSelectedIndex(index);
            setOpen(false);
        };

        const handleToggle = () => {
            setOpen(prevOpen => !prevOpen);
        };

        const handleClose = (event: Event) => {
            if (anchorRef.current && anchorRef.current.contains(event.target as HTMLElement)) {
                return;
            }
            setOpen(false);
        };

        return (<React.Fragment>
            <ButtonGroup sx={sx} variant={variant} ref={anchorRef} aria-label={ariaLabel}>
                <Button variant='contained' onClick={handleClick}>{options[selectedIndex]}</Button>
                <Button
                    size={size}
                    variant='contained'
                    aria-controls={open ? 'split-button-menu' : undefined}
                    aria-expanded={open ? 'true' : undefined}
                    aria-label="select merge strategy"
                    aria-haspopup="menu"
                    onClick={handleToggle}
                >
                    {<Icons.ArrowDropDown />}
                </Button>
            </ButtonGroup>
            <Popper
                sx={{
                    zIndex: 1,
                }}
                open={open}
                anchorEl={anchorRef.current}
                role={undefined}
                transition
                disablePortal
            >
                {({ TransitionProps, placement }) => (<Grow
                    {...TransitionProps}
                    style={{
                        transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom',
                    }}
                >
                    <Paper>
                        <ClickAwayListener onClickAway={handleClose}>
                            <MenuList menuItems={options.map((option, index) => ({ key: option, children: option, disabled: index === 2, selected: index === selectedIndex, onClick: handleMenuItemClick.bind(this, index) }))} id="split-button-menu" autoFocusItem />
                        </ClickAwayListener>
                    </Paper>
                </Grow>)}
            </Popper>
        </React.Fragment>);
    };


export default SplitButtonGroup;
