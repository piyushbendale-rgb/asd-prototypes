import React, { useEffect, useMemo, useState } from 'react';
import { Asset, AssetType } from '@/models/Asset';
import { getAssetsAction } from '@/store/assets/action';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Skeleton from '@/components/ui/common/elements/feedback/Skeleton';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import SearchField from '@/components/ui/pages/visual-promotions/banners/SearchField';
import AssetDialog from '@/components/ui/pages/visual-promotions/assets/AssetDialog';
import { matchesQuery } from '@/components/ui/pages/visual-promotions/assets/helpers';
import { WideDialog } from '@/components/ui/pages/visual-promotions/assets/styles/AssetDialog.style';
import {
    AssetCard, CardCheck, CardGrid, CardMedia, CardText, PickerBody, PickerEmpty, PickerToolbar
} from '@/components/ui/pages/visual-promotions/assets/styles/AssetPicker.style';

// Choose from Assets, opened from a banner's content (desktop or mobile): the saved assets of that content's type as
// cards, a search, and Add New Asset (which adds to the library and picks the new one). Use Asset hands the chosen
// asset back; double-clicking a card does the same.
const AssetPicker: React.FC<
    {
        open: boolean;
        type: AssetType;
        currentId?: number | null;
        onClose: () => void;
        onPick: (_asset: Asset) => void;
    }
> = (
    {
        open,
        type,
        currentId,
        onClose,
        onPick
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const t = translations.assets!;
        const { assets, isLoading } = useAppSelector((state: RootState) => state.assetsState);
        const [query, setQuery] = useState('');
        const [pickedId, setPickedId] = useState<number | null>(null);
        const [adding, setAdding] = useState(false);
        const typeLabel = t[`type-${type}`].toLowerCase();

        useEffect(() => {
            if (!open) return;
            setQuery('');
            setPickedId(currentId ?? null);
            appDispatch(getAssetsAction());
        }, [open, currentId, appDispatch]);

        const ofType = useMemo(() => assets.filter((asset: Asset) => asset.type === type), [assets, type]);
        const visible = useMemo(() => ofType.filter((asset: Asset) => matchesQuery(asset, query)), [ofType, query]);
        const picked = assets.find((asset: Asset) => asset.id === pickedId) ?? null;

        const usedLabel = (count: number) => (count === 1 ? t.pickerUsedOne : t.pickerUsedMany.replace('__count__', String(count)));

        const cards = () => {
            if (isLoading && assets.length === 0) {
                return (
                    <CardGrid aria-busy='true'>
                        {Array.from({ length: 6 }, (_, i) => (
                            <Skeleton key={i} variant='rounded' animation='wave' height={150} />
                        ))}
                    </CardGrid>
                );
            }
            if (visible.length === 0) {
                return (
                    <PickerEmpty data-automationtestid='asset-picker-empty'>
                        {query.trim()
                            ? t.pickerNoResults.replace('__type__', typeLabel).replace('__query__', query.trim())
                            : t.pickerEmpty.replace('__type__', typeLabel)}
                    </PickerEmpty>
                );
            }
            return (
                <CardGrid role='radiogroup' aria-label={t.pickerTitle}>
                    {visible.map((asset: Asset) => {
                        const selected = asset.id === pickedId;
                        const meta = asset.usedIn.length ? usedLabel(asset.usedIn.length) : '';
                        return (
                            <AssetCard
                                key={asset.id}
                                type='button'
                                role='radio'
                                aria-checked={selected}
                                selected={selected}
                                onClick={() => setPickedId(asset.id)}
                                onDoubleClick={() => onPick(asset)}
                                data-automationtestid={`asset-picker-card-${asset.id}`}
                            >
                                <CardMedia>
                                    {asset.type === 'image' && asset.src
                                        // eslint-disable-next-line @next/next/no-img-element
                                        ? <img src={asset.src} alt='' loading='lazy' />
                                        : (asset.type === 'video' ? <Icons.PlayCircleOutlineOutlined /> : <Icons.CodeOutlined />)}
                                    {selected && <CardCheck><Icons.Check /></CardCheck>}
                                </CardMedia>
                                <CardText>
                                    <span>{asset.name}</span>
                                    <span>{meta || t[`type-${asset.type}`]}</span>
                                </CardText>
                            </AssetCard>
                        );
                    })}
                </CardGrid>
            );
        };

        return (
            <>
                <WideDialog
                    width={720}
                    open={open && !adding}
                    onClose={onClose}
                    onDisagree={onClose}
                    onAgree={() => picked && onPick(picked)}
                    disabled={!picked}
                    title={t.pickerTitle}
                    agreeText={t.pickerUse}
                    disagreeText={t.dialogCancel}
                >
                    <PickerBody data-automationtestid='asset-picker'>
                        <PickerToolbar>
                            <SearchField
                                value={query}
                                placeholder={t.pickerSearchPlaceholder.replace('__type__', typeLabel)}
                                onChange={setQuery}
                            />
                            <Button
                                variant='outlined'
                                startIcon={<Icons.Add />}
                                onClick={() => setAdding(true)}
                                data-automationtestid='asset-picker-add'
                            >
                                {t.pickerAddNew}
                            </Button>
                        </PickerToolbar>
                        {cards()}
                    </PickerBody>
                </WideDialog>
                <AssetDialog
                    open={adding}
                    asset={null}
                    lockedType={type}
                    onClose={() => setAdding(false)}
                    onSaved={(asset) => {
                        setQuery('');
                        setPickedId(asset.id);
                    }}
                />
            </>
        );
    };

export default AssetPicker;
