// PROTOTYPE: floating panel for switching the prototype between states while reviewing it — generator
// status (Update Paused bar, Restart/Cancel button, nav "!" badge), empty rule lists, failing rule requests
// and slow responses. It only changes what the fake backend answers, then re-fetches, so every screen
// shows the state through its real components. Never part of the console UI.
import React, { useEffect, useState } from 'react';
import Tune from '@mui/icons-material/Tune';
import Close from '@mui/icons-material/Close';
import IconButton from '@mui/material/IconButton';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Switch from '@/components/ui/common/elements/input/Switch';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import { getSystemStatusAction } from '@/store/boost-admin/action';
import { getBoostRulesAction } from '@/store/personalization-settings-boost-rules/action';
import { getBrandRulesAction } from '@/store/personalization-settings-brand-rules/action';
import { getCategoryRulesAction } from '@/store/personalization-settings-category-rules/action';
import { getExcludedRulesAction } from '@/store/personalization-settings-global-exclusions/action';
import { getContextualGroupsAction } from '@/store/personalization-settings-contextual-groupings/action';
import { getSimilarProductRulesAction } from '@/store/personalization-settings-similar-product-rules/action';
import { getCrossSellProductRulesAction } from '@/store/personalization-settings-cross-sell-product-rules/action';
import { DEFAULT_TWEAKS, isDefaultTweaks, Latency, loadTweaks, RuleData, setTweaks, STATUS_OPTIONS, Tweaks } from '@/prototype/tweaks/tweaks';
import { ActiveDot, Control, Dock, Hint, Panel, PanelBody, PanelHeader, SwitchRow, Toggle } from '@/prototype/tweaks/styles/TweakPanel.style';

const OPEN_KEY = 'prototype-tweaks-open';

const TweakPanel: React.FC = () => {
    const appDispatch = useAppDispatch();
    const storeStatus = useAppSelector((state: RootState) => state.boostAdminState.status.systemStatus?.status);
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

    const refetchRules = () => {
        appDispatch(getExcludedRulesAction());
        appDispatch(getBoostRulesAction());
        appDispatch(getContextualGroupsAction());
        appDispatch(getBrandRulesAction());
        appDispatch(getSimilarProductRulesAction());
        appDispatch(getCrossSellProductRulesAction());
        appDispatch(getCategoryRulesAction());
    };

    const update = (patch: Partial<Tweaks>) => {
        const next = { ...tweaks, ...patch };
        setLocalTweaks(next);
        setTweaks(next);
        if ('systemStatus' in patch) appDispatch(getSystemStatusAction());
        if ('ruleData' in patch || 'failRuleRequests' in patch) refetchRules();
    };

    const reset = () => {
        setLocalTweaks(DEFAULT_TWEAKS);
        setTweaks(DEFAULT_TWEAKS);
        appDispatch(getSystemStatusAction());
        refetchRules();
    };

    // Restart / Cancel update change the status too, so the select follows the store, not only the panel.
    const statusValue = STATUS_OPTIONS.some((o) => o.value === storeStatus) ? storeStatus : tweaks.systemStatus;
    const isChanged = mounted && !isDefaultTweaks({ ...tweaks, systemStatus: statusValue ?? tweaks.systemStatus });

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
                            <label id='tweak-status-label'>Generator status</label>
                            <StandardSelect
                                fullWidth
                                size='small'
                                variant='outlined'
                                value={statusValue}
                                SelectDisplayProps={{ 'aria-labelledby': 'tweak-status-label' } as React.HTMLAttributes<HTMLDivElement>}
                                data-automationtestid='prototype-tweak-status'
                                onChange={(event) => update({ systemStatus: String(event.target.value) })}
                            >
                                {STATUS_OPTIONS.map((option) => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
                            </StandardSelect>
                            <Hint>“Updates paused” shows the Update Paused bar and the red “!” in the menu.</Hint>
                        </Control>
                        <Control>
                            <label id='tweak-rules-label'>Rule lists</label>
                            <StandardSelect
                                fullWidth
                                size='small'
                                variant='outlined'
                                value={tweaks.ruleData}
                                SelectDisplayProps={{ 'aria-labelledby': 'tweak-rules-label' } as React.HTMLAttributes<HTMLDivElement>}
                                data-automationtestid='prototype-tweak-rule-data'
                                onChange={(event) => update({ ruleData: event.target.value as RuleData })}
                            >
                                <MenuItem value='fixtures'>Sample rules</MenuItem>
                                <MenuItem value='empty'>No rules yet</MenuItem>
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
                            <label htmlFor='tweak-is-admin'>
                                Signed in as admin
                                <Hint as='span' sx={{ display: 'block' }}>Off hides Generator settings from the menu.</Hint>
                            </label>
                            <Switch
                                id='tweak-is-admin'
                                checked={tweaks.isAdmin}
                                data-automationtestid='prototype-tweak-is-admin'
                                onChange={(event) => update({ isAdmin: event.target.checked })}
                            />
                        </SwitchRow>
                        <SwitchRow>
                            <label htmlFor='tweak-fail-rules'>
                                Rule requests fail
                                <Hint as='span' sx={{ display: 'block' }}>Turns off again when you reload.</Hint>
                            </label>
                            <Switch
                                id='tweak-fail-rules'
                                checked={tweaks.failRuleRequests}
                                data-automationtestid='prototype-tweak-fail-rules'
                                onChange={(event) => update({ failRuleRequests: event.target.checked })}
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
