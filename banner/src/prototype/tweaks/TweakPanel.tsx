// PROTOTYPE: floating panel for switching the prototype between states while reviewing it: the banner list
// (sample, worst content, empty, at the limit), the asset list (sample, empty), failing banner and asset requests and slow responses. It only changes what the fake
// backend answers, then re-fetches, so every screen shows the state through its real components.
// Never part of the console UI.
import React, { useEffect, useState } from 'react';
import Tune from '@mui/icons-material/Tune';
import Close from '@mui/icons-material/Close';
import IconButton from '@mui/material/IconButton';
import { useAppDispatch } from '@/store';
import { reloadBannersAction } from '@/store/banners/action';
import { reloadAssetsAction } from '@/store/assets/action';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Switch from '@/components/ui/common/elements/input/Switch';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { AssetData, BannerData, DEFAULT_TWEAKS, isDefaultTweaks, Latency, loadTweaks, setTweaks, Tweaks } from '@/prototype/tweaks/tweaks';
import { ActiveDot, Control, Dock, Hint, Panel, PanelBody, PanelHeader, SwitchRow, Toggle } from '@/prototype/tweaks/styles/TweakPanel.style';

const OPEN_KEY = 'prototype-tweaks-open';

const TweakPanel: React.FC = () => {
    const appDispatch = useAppDispatch();
    // Start from the defaults so the first client render matches the server; saved tweaks load after mount.
    const [tweaks, setLocalTweaks] = useState<Tweaks>(DEFAULT_TWEAKS);
    const [open, setOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setLocalTweaks(loadTweaks());
        setMounted(true);
        try {
            setOpen(window.localStorage.getItem(OPEN_KEY) === '1');
        } catch {
            // Storage blocked: start closed.
        }
    }, []);

    const toggleOpen = (next: boolean) => {
        setOpen(next);
        try {
            window.localStorage.setItem(OPEN_KEY, next ? '1' : '0');
        } catch {
            // Not remembered; fine.
        }
    };

    const update = (patch: Partial<Tweaks>) => {
        const next = { ...tweaks, ...patch };
        setLocalTweaks(next);
        setTweaks(next);
        if ('bannerData' in patch || 'failBannerRequests' in patch) appDispatch(reloadBannersAction());
        if ('assetData' in patch || 'failBannerRequests' in patch) appDispatch(reloadAssetsAction());
    };

    const reset = () => {
        setLocalTweaks(DEFAULT_TWEAKS);
        setTweaks(DEFAULT_TWEAKS);
        appDispatch(reloadBannersAction());
        appDispatch(reloadAssetsAction());
    };

    const isChanged = mounted && !isDefaultTweaks(tweaks);

    return (
        <Dock>
            {open &&
                <Panel role='dialog' aria-label='Prototype controls' data-automationtestid='prototype-tweak-panel'
                    onKeyDown={(event) => event.key === 'Escape' && toggleOpen(false)}>
                    <PanelHeader>
                        <Tune fontSize='small' />
                        <div style={{ flex: 1 }}>
                            <h2>Prototype controls</h2>
                            <p>Switch the fake backend between states</p>
                        </div>
                        <IconButton size='small' aria-label='Close prototype controls' onClick={() => toggleOpen(false)}>
                            <Close fontSize='small' />
                        </IconButton>
                    </PanelHeader>
                    <PanelBody>
                        <Control>
                            <label id='tweak-banners-label'>Banner list</label>
                            <StandardSelect
                                fullWidth
                                size='small'
                                variant='outlined'
                                value={tweaks.bannerData}
                                SelectDisplayProps={{ 'aria-labelledby': 'tweak-banners-label' } as React.HTMLAttributes<HTMLDivElement>}
                                data-automationtestid='prototype-tweak-banner-data'
                                onChange={(event) => update({ bannerData: event.target.value as BannerData })}
                            >
                                <MenuItem value='fixtures'>Sample banners</MenuItem>
                                <MenuItem value='worst'>Worst content (long names, 14 campaigns, blank HTML)</MenuItem>
                                <MenuItem value='empty'>No banners yet</MenuItem>
                                <MenuItem value='max'>At the limit (50)</MenuItem>
                            </StandardSelect>
                            <Hint>“At the limit” shows the limit banner and disables Add New Banner.</Hint>
                        </Control>
                        <Control>
                            <label id='tweak-assets-label'>Asset list</label>
                            <StandardSelect
                                fullWidth
                                size='small'
                                variant='outlined'
                                value={tweaks.assetData}
                                SelectDisplayProps={{ 'aria-labelledby': 'tweak-assets-label' } as React.HTMLAttributes<HTMLDivElement>}
                                data-automationtestid='prototype-tweak-asset-data'
                                onChange={(event) => update({ assetData: event.target.value as AssetData })}
                            >
                                <MenuItem value='fixtures'>Sample assets</MenuItem>
                                <MenuItem value='empty'>No assets yet</MenuItem>
                            </StandardSelect>
                        </Control>
                        <Control>
                            <label id='tweak-latency-label'>Network</label>
                            <StandardSelect
                                fullWidth
                                size='small'
                                variant='outlined'
                                value={tweaks.latency}
                                SelectDisplayProps={{ 'aria-labelledby': 'tweak-latency-label' } as React.HTMLAttributes<HTMLDivElement>}
                                data-automationtestid='prototype-tweak-latency'
                                onChange={(event) => update({ latency: event.target.value as Latency })}
                            >
                                <MenuItem value='fast'>Fast (0.15 s)</MenuItem>
                                <MenuItem value='slow'>Slow (2 s), to see loading states</MenuItem>
                            </StandardSelect>
                        </Control>
                        <SwitchRow>
                            <label htmlFor='tweak-fail-banners'>
                                Banner and asset requests fail
                                <Hint as='span' sx={{ display: 'block' }}>Turns off again when you reload.</Hint>
                            </label>
                            <Switch
                                id='tweak-fail-banners'
                                checked={tweaks.failBannerRequests}
                                data-automationtestid='prototype-tweak-fail-banners'
                                onChange={(event) => update({ failBannerRequests: event.target.checked })}
                            />
                        </SwitchRow>
                        <Button variant='outlined' onClick={reset} data-automationtestid='prototype-tweak-reset'>
                            Reset to defaults
                        </Button>
                    </PanelBody>
                </Panel>
            }
            <Toggle
                type='button'
                aria-expanded={open}
                data-automationtestid='prototype-tweak-toggle'
                onClick={() => toggleOpen(!open)}
            >
                <Tune />Prototype
                {isChanged && <ActiveDot aria-label='(changed from defaults)' role='img' />}
            </Toggle>
        </Dock>
    );
};

export default TweakPanel;
