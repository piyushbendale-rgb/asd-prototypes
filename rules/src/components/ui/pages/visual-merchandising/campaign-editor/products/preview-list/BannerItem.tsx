import React from 'react';
import { Campaign } from '@/models/Campaign';
import Grid from '@/components/ui/common/elements/layout/Grid';
import MediaRender from '@/components/ui/pages/visual-merchandising/campaign-editor/products/MediaRender';

const BannerItem: React.FC<
    {
        position: number;
        banner: Campaign['contents'][0];
    }
> = (
    {
        position,
        banner,
    }
) => {

        return (
            <Grid
                item
                xs={'auto'}
                data-item-index={position}
                key={`inline-banner-${position}`}
                sx={{ display: 'flex', position: 'relative' }}
            >
                <MediaRender
                    index={banner.index || 0}
                    position={position}
                    banner={banner}
                />
            </Grid>
        );
    };

export default BannerItem;
