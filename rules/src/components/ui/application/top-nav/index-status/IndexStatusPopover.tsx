import { useTranslation } from '@/store';
import Popover from '@/components/ui/common/coming-soon/Popover';

const IndexStatusPopover: React.FC<
    {

        open: boolean,
        anchorEl: any,
        handleClose: () => void
    }
> = (
    {
        open,
        anchorEl,
        handleClose
    }
) => {
        const { translations } = useTranslation();

        return (
            <Popover
                open={open}
                anchorEl={anchorEl}
                title={translations.application!.comingSoon.comingSoonContentTitle}
                subtitle={translations.application!.comingSoon.comingSoonContentSubtitle}
                closeButtonText={translations.application!.comingSoon.comignSoonContentButtonText}
                onClose={handleClose}
            />
        );
    };

export default IndexStatusPopover;
