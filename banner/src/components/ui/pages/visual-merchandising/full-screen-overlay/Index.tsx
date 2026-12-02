import { Fade } from '@mui/material';
import { useRouter } from 'next/router';
import React, { useEffect, useRef } from 'react';
import { getSessionStorageItem } from '@/utils/sessionStorage';
import { setCampaignEditorDialogAction } from '@/store/campaign-editor/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setResetGlobalCampaignEditorStateAction } from '@/store/campaign-editor/editor-init-action';
import { OverlayContent, OverlayBackdrop } from '@/components/ui/pages/visual-merchandising/full-screen-overlay/styles/Index.style';

/**
 * Full-screen host for the campaign editor.
 *
 * The editor is shown on top of the campaigns list. It is not a separate
 * route — query params on the campaigns URL control the editor.
 *
 * [1] Open editor (not in this file)
 *     User opens a campaign:
 *     /visual-merchandising/campaigns?edit=29&tool-menu=campaign
 *     → Redux opens the editor.
 *     Click: CampaignList / MenuAction / AddNewCampaign push the URL and dispatch OPEN_EDITOR_DIALOG.
 *     Reload or shared link: getServerSideProps in pages/visual-merchandising/campaigns sees the params and opens it.
 *
 * [2] Browser Back/Forward
 *     User navigates between URLs:
 *     /visual-merchandising/campaigns?tab=targeted-campaigns (LIST)
 *     ↔ /visual-merchandising/campaigns?edit=29&tool-menu=campaign (EDITOR with Campaign)
 *     → Redux opens/closes the editor to match the URL.
 *
 * [3] Close editor
 *     User closes the editor:
 *     /visual-merchandising/campaigns?edit=29&tool-menu=campaign (EDITOR with Campaign)
 *     → /visual-merchandising/campaigns?tab=targeted-campaigns (LIST)
 *     → Redux closes and resets the editor.
 *
 * [4] Unsaved changes
 *     User navigates Back, refreshes, or closes the tab with unsaved changes
 *     → user is asked to confirm before leaving.
 *
 * All URL changes stay shallow so Next.js does not re-run getServerSideProps
 * and reload the campaigns list.
 */

// [4] Called at event time, not render time: CopiedCampaign lives in sessionStorage.
const hasUnsavedChanges = (editorRedirectBlocked: boolean) => editorRedirectBlocked && !getSessionStorageItem('CopiedCampaign');

const FullScreenOverlay: React.FC<
    {
        children: React.ReactNode;
    }
> = (
    {
        children
    }
) => {
        const { activeTab } = useAppSelector((state: RootState) => state.campaignFoldersState);
        const { editorDialogState: { openDialog }, editorRedirectBlocked } = useAppSelector((state: RootState) => state.campaignEditorState);
        const router = useRouter();
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();

        // Set by [2] when Back closed the editor. The URL is already the list, so [3] must not navigate.
        // e.g. [list, edit=29] + Back -> URL is list, editor closes -> [3] does nothing to the URL.
        const closedByBackButtonRef = useRef(false);

        // Set by [2] when the user clicks "Stay" on the unsaved-changes prompt [4].
        // e.g. [list, edit=29] + Back -> browser is on list -> "Stay" -> we write edit=29 over it: [edit=29, edit=29].
        // The list entry is gone, so [3] must replace, not back().
        const listEntryOverwrittenRef = useRef(false);

        const hasEditorParams = (url: string) => ['edit', 'query', 'tool-menu', 'variationId', 'filterField', 'filterValue'].some((key) => url.includes(key));

        /**
         * Is the history entry right behind the current one the list page? Decides back() vs replace() in [3].
         * Reads the real history URLs through the Navigation API. Browsers without it get false, so [3]
         * always replaces: at worst an extra list entry, never a back() onto the wrong page or another site.
         *
         *   [list, edit=29]                      -> true   back() lands on list
         *   [edit=29] (opened from a shared link) -> false  nothing behind, must replace
         *   [list, edit=29, edit=999 (typed)]    -> false  back() would reopen campaign 29
         */
        const isListPageBehindInHistory = (): boolean => {
            const { navigation } = window as unknown as {
                navigation?: { currentEntry: { index: number } | null; entries: () => { url: string | null }[] };
            };
            if (!navigation?.currentEntry) return false;

            const previousUrl = navigation.entries()[navigation.currentEntry.index - 1]?.url;
            if (!previousUrl) return false;

            const { origin, pathname, search } = new URL(previousUrl);
            return origin === window.location.origin && pathname === window.location.pathname && !hasEditorParams(search);
        };

        /**
         * [2] Browser Back/Forward. When this runs the browser has ALREADY moved to the target URL.
         * Return false = we handled it, Next does nothing. Return true = Next handles it.
         */
        useEffect(() => {
            router.beforePopState(({ url, as }) => {
                // a) Unsaved changes [4]: ask first.
                if (hasUnsavedChanges(editorRedirectBlocked)) {
                    // eslint-disable-next-line no-alert
                    if (!window.confirm(translations.campaignEditor!.unsavedChangesLeaveConfirmationText)) {
                        // "Stay": put the editor URL back in the address bar (see listEntryOverwrittenRef).
                        router.replace(router.asPath, undefined, { shallow: true });
                        listEntryOverwrittenRef.current = true;
                        return false;
                    }
                    appDispatch(setResetGlobalCampaignEditorStateAction());
                }

                // b) Open or close the editor to match the URL we landed on.
                //   Back to  ?tab=targeted-campaigns   while editor open   -> close it
                //   Forward  ?edit=29                  while editor closed -> open it
                //   Forward  ?tool-menu=campaign       while editor closed -> open it (new campaign)
                const targetIsEditorUrl = hasEditorParams(url);
                const targetIsNewCampaign = url.includes('tool-menu') && !url.includes('edit');
                if (targetIsEditorUrl && !openDialog && !targetIsNewCampaign) {
                    closedByBackButtonRef.current = false;
                    appDispatch(setCampaignEditorDialogAction({ type: 'OPEN_EDITOR_DIALOG' }));
                } else if (!targetIsEditorUrl && openDialog && !targetIsNewCampaign) {
                    closedByBackButtonRef.current = true;
                    appDispatch(setCampaignEditorDialogAction({ type: 'CLOSE_EDITOR_DIALOG' }));
                } else if (targetIsNewCampaign && !openDialog) {
                    appDispatch(setCampaignEditorDialogAction({ type: 'OPEN_EDITOR_DIALOG' }));
                }

                // c) Keep the route shallow ourselves instead of letting Next decide.
                // Next only treats Back as shallow if a shallow route already happened since the page loaded.
                // e.g. reload on ?tool-menu=campaign -> editor closes -> [3] calls back() -> Next sees no shallow
                //      route since the reload -> re-runs getServerSideProps -> list stuck on skeleton.
                // Same page (only the query changed) -> replace() just syncs the router; it adds no history entry.
                const targetPathname = new URL(as, window.location.origin).pathname;
                const currentPathname = new URL(router.asPath, window.location.origin).pathname;
                if (targetPathname === currentPathname) {
                    router.replace(as, undefined, { shallow: true, scroll: false });
                    return false;
                }

                return true;
            });

            return () => {
                router.beforePopState(() => true);
            };
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [openDialog, appDispatch, router, editorRedirectBlocked]);

        /**
         * [3] Editor closed from anywhere (close button, delete, invalid id, Back).
         * If the URL still has editor params, swap it for the list URL WITHOUT adding a history entry,
         * then reset the editor so the next open starts fresh.
         *
         *   [list, edit=29]                       close -> back()     -> [list]
         *   [edit=29] (shared link)               close -> replace()  -> [list]
         *   [list, edit=29, edit=999 (typed)]     close -> replace()  -> [list, edit=29, list]
         *   [list, ?tool-menu=campaign] + reload  close -> back()     -> [list]  (shallow thanks to [2c])
         */
        useEffect(() => {
            if (!openDialog) {
                const handleEditorClosed = async () => {
                    const listIsBehind = isListPageBehindInHistory();
                    const urlStillHasEditorParams = hasEditorParams(window.location.search);

                    if (!closedByBackButtonRef.current && urlStillHasEditorParams) {
                        if (listIsBehind && !listEntryOverwrittenRef.current) {
                            // List is right behind us: step back to it. Pushing it again would give [list, list].
                            router.back();
                        } else {
                            // No list behind us: turn the current entry into the list.
                            await router.replace(
                                `/visual-merchandising/campaigns?tab=${['default-campaigns', 'targeted-campaigns'][activeTab]}`,
                                undefined,
                                { shallow: true }
                            );
                        }
                    }

                    closedByBackButtonRef.current = false;
                    listEntryOverwrittenRef.current = false;
                    appDispatch(setResetGlobalCampaignEditorStateAction());
                };
                handleEditorClosed();
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [openDialog]);

        // [4] Refresh / tab close with unsaved changes -> native browser "Leave site?" prompt.
        useEffect(() => {
            const handleBeforeUnload = (event: BeforeUnloadEvent) => {
                if (hasUnsavedChanges(editorRedirectBlocked)) {
                    // Modern browsers show their own "Leave site?" text and ignore this one.
                    event.preventDefault();
                    event.returnValue = translations.campaignEditor!.unsavedChangesLeaveConfirmationText;
                    return translations.campaignEditor!.unsavedChangesLeaveConfirmationText;
                }

                return undefined;
            };

            window.addEventListener('beforeunload', handleBeforeUnload);
            return () => window.removeEventListener('beforeunload', handleBeforeUnload);
        }, [editorRedirectBlocked, translations.campaignEditor]);

        return (
            <Fade
                in={openDialog}
                appear={false}
                unmountOnExit
                mountOnEnter
            >
                <OverlayBackdrop openDialog={openDialog}>
                    <OverlayContent onClick={(e) => e.stopPropagation()}>
                        {/* When closing (!openDialog), we render NULL instead of the heavy Editor.
                         This unblocks the Main Thread immediately, allowing the Fade animation */}
                        {openDialog ? children : null}
                    </OverlayContent>
                </OverlayBackdrop>
            </Fade>
        );
    };

export default FullScreenOverlay;
