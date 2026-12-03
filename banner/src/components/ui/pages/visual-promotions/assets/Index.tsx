import React, { useEffect, useState } from 'react';
import { Asset, ASSET_TYPES, AssetType } from '@/models/Asset';
import { reloadAssetsAction } from '@/store/assets/action';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Grid from '@/components/ui/common/elements/layout/Grid';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import PageHeader from '@/components/ui/application/page-header/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { RootState, useAppDispatch, useAppSelector, useSelectedWebsite, useTranslation } from '@/store';
import SearchField from '@/components/ui/pages/visual-promotions/banners/SearchField';
import AssetDialog from '@/components/ui/pages/visual-promotions/assets/AssetDialog';
import AssetsList from '@/components/ui/pages/visual-promotions/assets/AssetsList';
import { Box as EmptyText } from '@/components/ui/pages/visual-promotions/banners/styles/EmptyList.style';
import { ListCanvas, PageToolbar, StatusFilterBox, TableCard } from '@/components/ui/pages/visual-promotions/banners/styles/PageContent.style';

type TypeFilter = 'all' | AssetType;

// Merchandising > Visual Promotions > Assets: images, videos and HTML saved once and used in any banner. Laid out
// as the Banners page: Add New Asset beside the title, then search and a type filter above the table (or the empty
// state). Add and Edit open the asset dialog.
const Assets: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { translations } = useTranslation();
    const t = translations.assets!;
    const { isLoading, assets } = useAppSelector((state: RootState) => state.assetsState);
    const [query, setQuery] = useState('');
    const [type, setType] = useState<TypeFilter>('all');
    const [dialog, setDialog] = useState<{ open: boolean; asset: Asset | null }>({ open: false, asset: null });

    useEffect(() => {
        if (selectedWebsite.siteId) appDispatch(reloadAssetsAction());
    }, [appDispatch, selectedWebsite]);

    const openDialog = (asset: Asset | null) => setDialog({ open: true, asset });
    const addButton = (variant: 'contained' | 'outlined', testId: string) => (
        <Button
            disabled={isLoading}
            startIcon={<Icons.Add />}
            variant={variant}
            onClick={() => openDialog(null)}
            data-automationtestid={testId}
        >
            {t.addAssetButtonLabel}
        </Button>
    );

    return (
        <Box>
            <Grid
                container
                spacing={1}
                sx={{ width: '100%', m: 0 }}>
                <PageHeader actions={addButton('contained', 'addbutton')} />
                <PageContentLayout>
                    <PageSkeleton loading={isLoading} type={skeletonType.ADMIN_TABLE_SKELETON}>
                        <ListCanvas>
                            {assets.length > 0 && (
                                <TableCard>
                                    <PageToolbar>
                                        <SearchField value={query} placeholder={t.searchPlaceholder} onChange={setQuery} />
                                        <StatusFilterBox>
                                            <StandardSelect
                                                fullWidth
                                                size='small'
                                                variant='outlined'
                                                value={type}
                                                inputProps={{ 'aria-label': t.typeFilterLabel }}
                                                onChange={(event) => setType(event.target.value as TypeFilter)}
                                                data-automationtestid='asset-type-filter'
                                            >
                                                <MenuItem value='all'>{t.typeFilterAll}</MenuItem>
                                                {ASSET_TYPES.map((option) => (
                                                    <MenuItem key={option} value={option}>{t[`type-${option}`]}</MenuItem>
                                                ))}
                                            </StandardSelect>
                                        </StatusFilterBox>
                                    </PageToolbar>
                                    <AssetsList query={query} type={type === 'all' ? null : type} onEdit={openDialog} />
                                </TableCard>
                            )}
                            {assets.length === 0 && (
                                <EmptyListBox>
                                    <Icons.PermMediaOutlined />
                                    <EmptyText>
                                        <Typography>{t.emptyListTitle}</Typography>
                                        <Typography>{t.emptyListSubtitle}</Typography>
                                    </EmptyText>
                                    {addButton('outlined', 'emptylistbox-addbutton')}
                                </EmptyListBox>
                            )}
                        </ListCanvas>
                    </PageSkeleton>
                </PageContentLayout>
            </Grid>
            <AssetDialog
                open={dialog.open}
                asset={dialog.asset}
                onClose={() => setDialog((current) => ({ ...current, open: false }))}
            />
        </Box>
    );
};

export default Assets;
