import React, { useEffect, useState } from 'react';
import { Asset } from '@/models/Asset';
import { BannerContent } from '@/models/Banner';
import { getAssetsAction } from '@/store/assets/action';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import AssetPicker from '@/components/ui/pages/visual-promotions/assets/AssetPicker';
import AssetThumbnail from '@/components/ui/pages/visual-promotions/assets/AssetThumbnail';
import { HelpText } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import { LinkedActions, LinkedAsset, LinkedText, SourceBox } from '@/components/ui/pages/visual-promotions/banners/styles/ContentAssetSource.style';

// What picking an asset puts in the banner's content. The banner keeps its own copy (and the asset's id), so later
// changes to the asset don't change banners that already use it. Link, title and a video's size stay the merchant's own.
export const contentFromAsset = (content: BannerContent, asset: Asset): BannerContent => ({
    ...content,
    assetId: asset.id,
    type: asset.type,
    src: asset.type === 'html' ? content.src : asset.src,
    html: asset.type === 'html' ? asset.html : content.html,
    alt: asset.type === 'image' ? asset.alt : content.alt,
    title: content.title || asset.name,
});

// Above a banner content's fields (desktop or mobile): Choose from Assets, or, once one is used, which asset it
// came from with Change and Unlink. Typing over the URL or HTML unlinks it (ContentFields).
const ContentAssetSource: React.FC<
    {
        prefix: 'desktop' | 'mobile';
        content: BannerContent;
        onChange: (_content: BannerContent) => void;
    }
> = (
    {
        prefix,
        content,
        onChange
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const t = translations.assets!;
        const { assets } = useAppSelector((state: RootState) => state.assetsState);
        const [picking, setPicking] = useState(false);
        const linked = content.assetId ? assets.find((asset: Asset) => asset.id === content.assetId) ?? null : null;

        // The banner page doesn't load the library otherwise; the linked asset's name needs it.
        useEffect(() => {
            if (content.assetId && assets.length === 0) appDispatch(getAssetsAction());
        }, [appDispatch, content.assetId, assets.length]);

        return (
            <SourceBox data-automationtestid={`form-${prefix}-asset-source`}>
                {linked ? (
                    <>
                        <LinkedAsset>
                            <AssetThumbnail asset={linked} />
                            <LinkedText>
                                <span>{t.contentLinkedLabel}</span>
                                <span>{linked.name}</span>
                            </LinkedText>
                            <LinkedActions>
                                <Button variant='text' onClick={() => setPicking(true)} data-automationtestid={`form-${prefix}-asset-change`}>
                                    {t.contentChange}
                                </Button>
                                <Button
                                    variant='text'
                                    title={t.contentUnlinkHelp}
                                    onClick={() => onChange({ ...content, assetId: null })}
                                    data-automationtestid={`form-${prefix}-asset-unlink`}
                                >
                                    {t.contentUnlink}
                                </Button>
                            </LinkedActions>
                        </LinkedAsset>
                        <HelpText sx={{ mt: '4px' }}>{t.contentLinkedHelp}</HelpText>
                    </>
                ) : (
                    <Button
                        variant='outlined'
                        startIcon={<Icons.PermMediaOutlined />}
                        onClick={() => setPicking(true)}
                        data-automationtestid={`form-${prefix}-asset-choose`}
                    >
                        {t.contentChooseButton}
                    </Button>
                )}
                <AssetPicker
                    open={picking}
                    type={content.type}
                    currentId={content.assetId ?? null}
                    onClose={() => setPicking(false)}
                    onPick={(asset) => {
                        onChange(contentFromAsset(content, asset));
                        setPicking(false);
                    }}
                />
            </SourceBox>
        );
    };

export default ContentAssetSource;
