import React from 'react';
import { BannerContent } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import { Thumbnail } from '@/components/ui/pages/visual-promotions/banners/styles/BannersList.style';

// Small preview in the list: the image itself, or the type's icon for HTML and video banners
// (rendering their markup or player in every row would be heavy and slow the table down).
const BannerThumbnail: React.FC<
    {
        content: BannerContent
    }
> = (
    {
        content
    }
) => {
        if (content.type === 'image' && content.src) {
            return (
                <Thumbnail>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={content.src} alt='' loading='lazy' />
                </Thumbnail>
            );
        }
        return (
            <Thumbnail aria-hidden='true'>
                {content.type === 'video' ? <Icons.PlayCircleOutlineOutlined /> : <Icons.CodeOutlined />}
            </Thumbnail>
        );
    };

export default BannerThumbnail;
