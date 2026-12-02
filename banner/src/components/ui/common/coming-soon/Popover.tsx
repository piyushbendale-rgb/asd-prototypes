import React from 'react';
import { PopoverProps } from '@mui/material/Popover/Popover';
import ComingSoon from '@/components/ui/common/coming-soon/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { Popover as CommonPopover, Actions } from '@/components/ui/common/coming-soon/styles/Popover.style';

const Popover: React.FC<
    PopoverProps &
    {
        id?: string,
        title: string;
        subtitle: string;
        closeButtonText?: string;
        onClose: () => void;
    }
> = (
    {
        id,
        open,
        title,
        onClose,
        anchorEl,
        subtitle,
        closeButtonText,
        anchorOrigin = { vertical: 'bottom', horizontal: 'center' },
        transformOrigin = { vertical: 'top', horizontal: 'center' },
        ...rest
    }
) => {
        return (
            <CommonPopover
                open={open}
                anchorEl={anchorEl}
                onClose={onClose}
                id={id || (open ? 'custom-popper' : '')}
                anchorOrigin={anchorOrigin}
                transformOrigin={transformOrigin}
                {...rest}
            >
                <ComingSoon title={title} subtitle={subtitle} />
                <Actions>
                    <Button onClick={onClose} variant="contained">
                        {closeButtonText}
                    </Button>
                </Actions>
            </CommonPopover>
        );
    };

export default Popover;
