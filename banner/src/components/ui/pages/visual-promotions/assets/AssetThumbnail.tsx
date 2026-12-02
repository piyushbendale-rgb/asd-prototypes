import React from 'react';
import { Asset } from '@/models/Asset';
import Icons from '@/components/ui/common/elements/Icons';
import { Thumbnail } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';

// The banner list's thumbnail (banners/BannerThumbnail): the image itself, or the type's icon for video and HTML.
const AssetThumbnail: React.FC<{ asset: Pick<Asset, 'type' | 'src'> }> = ({ asset }) => {
    if (asset.type === 'image' && asset.src) {
        return (
            <Thumbnail>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset.src} alt='' loading='lazy' />
            </Thumbnail>
        );
    }
    return (
        <Thumbnail aria-hidden='true'>
            {asset.type === 'video' ? <Icons.PlayCircleOutlineOutlined /> : <Icons.CodeOutlined />}
        </Thumbnail>
    );
};

export default AssetThumbnail;
