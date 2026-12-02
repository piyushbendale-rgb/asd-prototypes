import React, { useState } from 'react';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Typography from '@/components/ui/common/elements/layout/Typography';
import InfoPopover from '@/components/ui/application/top-nav/info/InfoPopover';
import { Popover, Button } from '@/components/ui/application/top-nav/info/styles/Index.style';

export const Info: React.FC = () => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const { translations } = useTranslation();
    const open = Boolean(anchorEl);
    const handleOpen = (event: React.MouseEvent<HTMLElement>) => setAnchorEl(anchorEl ? null : event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    return (
        <>
            <Button
                onClick={handleOpen}
                startIcon={<Icons.InfoOutlined />}
                data-automationtestid="header-link-info"
                aria-describedby={open ? 'info-popper' : ''}
                active={open}
            >
                <Typography>
                    {translations.topNavigation!.info}
                </Typography>
            </Button>
            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                id={open ? 'info-popper' : ''}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center', }}
                transformOrigin={{ vertical: 'top', horizontal: 'center', }}>
                <InfoPopover onClose={handleClose} />
            </Popover>
        </>
    );
};

export default Info;
