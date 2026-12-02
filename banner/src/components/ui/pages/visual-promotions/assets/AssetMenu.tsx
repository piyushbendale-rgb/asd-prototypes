import React, { useState } from 'react';
import { Asset } from '@/models/Asset';
import { parseHtmlString } from '@/utils/html';
import { removeAssetAction } from '@/store/assets/action';
import { useAppDispatch, useTranslation } from '@/store';
import ActionMenu from '@/components/ui/common/action-menu/Index';
import DeleteDialog from '@/components/ui/common/action-dialog/Index';
import { withName } from '@/components/ui/pages/visual-promotions/banners/helpers';
import { usedInLabel } from '@/components/ui/pages/visual-promotions/assets/helpers';
import { DialogCampaignList } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';

// The row menu (as banners/MenuAction): Edit opens the asset dialog; Delete asks first, naming the banners that use it.
const AssetMenu: React.FC<{ asset: Asset; onEdit: (_asset: Asset) => void }> = ({ asset, onEdit }) => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const t = translations.assets!;
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [openDialog, setOpenDialog] = useState(false);
    const [loading, setLoading] = useState(false);

    const close = () => {
        setAnchorEl(null);
        setOpenDialog(false);
    };

    const remove = async () => {
        setLoading(true);
        await appDispatch(removeAssetAction(asset.id));
        setLoading(false);
        close();
    };

    const confirmationText = asset.usedIn.length > 0
        ? (
            <>
                {parseHtmlString(withName(t.deleteDialogInUseText, asset.name).replace('__count__', usedInLabel(asset.usedIn.length, translations)), 'span')}
                <DialogCampaignList>
                    {asset.usedIn.map((banner) => <span key={banner.id}>{banner.name}</span>)}
                </DialogCampaignList>
            </>
        )
        : parseHtmlString(withName(t.deleteDialogConfirmationText, asset.name), 'span');

    return (
        <>
            <ActionMenu
                menuItems={[
                    {
                        key: 'Edit Asset',
                        onClick: () => {
                            close();
                            onEdit(asset);
                        },
                        children: t.menuActionEditLabel,
                    },
                    {
                        key: 'Delete Asset',
                        onClick: () => {
                            setAnchorEl(null);
                            setOpenDialog(true);
                        },
                        children: t.menuActionDeleteLabel,
                    },
                ]}
                onClose={close}
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClickActionBtn={(event) => setAnchorEl(event.currentTarget)}
            />
            <DeleteDialog
                loading={loading}
                openDialog={openDialog}
                handleClose={close}
                handleAction={remove}
                title={t.deleteDialogTitle}
                disagreeText={t.deleteDialogCancelLabel}
                agreeText={t.deleteDialogConfirmLabel}
                confirmationText={confirmationText}
            />
        </>
    );
};

export default AssetMenu;
