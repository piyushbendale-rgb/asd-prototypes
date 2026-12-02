import theme from '@/components/theme';
import React, { useEffect, useRef } from 'react';
import { LiveboardEmbed, useEmbedRef } from '@thoughtspot/visual-embed-sdk/react';
import { Action, EmbedEvent, HostEvent, RuntimeFilterOp } from '@thoughtspot/visual-embed-sdk';

const Liveboard: React.FC<
    {
        locale: string,
        liveboardId: string;
        siteId?: string,
        currencyCode?: string;
        customVisibleActions?: { [actionName: string]: () => void },
        disabledActions?: Action[],
        hiddenActions?: Action[],
        defaultFilters?: {
            column: string,
            oper: RuntimeFilterOp,
            values: string[]
        }[],
        customRuntimeFilters?: {
            columnName: string,
            operator: RuntimeFilterOp,
            values: string[]
        }[],
        hideLoader: () => void,
        runtimeParameters?: Array<{ name: string, value: string }>
    }
> = (
    {
        locale,
        liveboardId,
        siteId,
        currencyCode,
        customVisibleActions = {},
        disabledActions,
        hiddenActions,
        defaultFilters = [],
        customRuntimeFilters = [],
        hideLoader,
        runtimeParameters
    }
) => {
        const embedRef = useEmbedRef<typeof LiveboardEmbed>();
        const currencyAppliedFor = useRef<unknown>(null);
        const visibleActions = [
            Action.CrossFilter,
            Action.Download,
            Action.DownloadAsCsv,
            Action.DownloadAsXlsx,
            Action.DownloadAsPdf,
            Action.Present,
            Action.Schedule,
            Action.SchedulesList,
            Action.PersonalisedViewsDropdown,
            Action.ManageMonitor,
            Action.CreateMonitor
        ].concat(Object.keys(customVisibleActions ?? []) as Action[]);

        useEffect(() => {
            const embed = embedRef.current;

            const handleCustomAction = (payload: any) => {
                if (customVisibleActions[payload?.data?.id]) customVisibleActions[payload.data.id]();
            };

            const handleDataEvent = () => {
                currencyAppliedFor.current = embed;
                embed?.trigger(HostEvent.UpdateFilters, {
                    filters: [
                        {
                            column: 'Currency',
                            oper: RuntimeFilterOp.EQ,
                            values: [currencyCode]
                        },
                        ...defaultFilters
                    ]
                }).catch((error: unknown) => {
                    // The SDK rejects with { error: 'No answer found.' } when the liveboard cannot apply the filters;
                    // the page still renders, so only that rejection is ignored. Anything else is rethrown so it is
                    // still reported.
                    if (typeof error === 'object' && error !== null && 'error' in error && error.error === 'No answer found.') return;
                    throw error;
                });
                embed?.off(EmbedEvent.Data, handleDataEvent);
            };

            embed?.on(EmbedEvent.LiveboardRendered, hideLoader);
            embed?.on(EmbedEvent.Error, hideLoader);
            embed?.on(EmbedEvent.CustomAction, handleCustomAction);
            if (currencyCode && currencyAppliedFor.current !== embed) embed?.on(EmbedEvent.Data, handleDataEvent);

            return () => {
                embed?.off(EmbedEvent.LiveboardRendered, hideLoader);
                embed?.off(EmbedEvent.Error, hideLoader);
                embed?.off(EmbedEvent.CustomAction, handleCustomAction);
                embed?.off(EmbedEvent.Data, handleDataEvent);
            };
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [siteId, locale, liveboardId, currencyCode, defaultFilters, hideLoader, customRuntimeFilters, customVisibleActions]);

        if (siteId === '' || liveboardId === '') return null;

        return (
            <LiveboardEmbed
                ref={embedRef}
                locale={locale}
                liveboardId={liveboardId}
                visibleActions={visibleActions}
                disabledActions={disabledActions}
                hiddenActions={hiddenActions}
                runtimeFilters={[
                    ...(siteId ? [{
                        columnName: 'Site_ID',
                        operator: RuntimeFilterOp.EQ,
                        values: [siteId]
                    }] : []),
                    ...customRuntimeFilters
                ]}
                runtimeParameters={runtimeParameters || []}
                fullHeight={true}
                customizations={{
                    style: {
                        customCSS: {
                            rules_UNSTABLE: {
                                '.authenticated-app-view-module__pageContent': {
                                    'overflow': 'hidden !important',
                                    '--ag-odd-row-background-color': theme.palette.athos.custom04 + ' !important'
                                },
                                '.pinboard-module__pinboardPage': {
                                    'padding-top': '20px'
                                },
                                '.ReactModal__Overlay--after-open': {
                                    'padding-top': '20px !important',
                                },
                                '.bk-outline .ag-theme-alpine .ag-row:nth-of-type(even)': {
                                    'background-color': `${theme.palette.dev.custom05} !important`
                                },
                                '.bk-outline .ag-theme-alpine .ag-row:hover, .bk-zebra .ag-theme-alpine .ag-row:hover': {
                                    'background-color': '#F6FBFF !important',
                                },
                                '.bk-outline .ag-theme-alpine .ag-row:nth-of-type(even):hover': {
                                    'background-color': '#EFF5FF !important'
                                },
                                '#isPublic': {
                                    display: 'none'
                                },
                                '.header-cell-module__sortableHeaderCell:has(> .header-cell-module__unsortableColumnHeader[aria-label="Anyone can view "])': {
                                    display: 'none'
                                }
                            }
                        }
                    }
                }}
                frameParams={{ height: '100%', width: '100%' }}
            />
        );
    };

export default Liveboard;
