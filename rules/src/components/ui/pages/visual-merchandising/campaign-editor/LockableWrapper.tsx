import React, { useEffect, useRef } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { useAppSelector, useTranslation, RootState } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { LockedPaper } from '@/components/ui/pages/visual-merchandising/campaign-editor/styles/LockedWrapper.style';

const LockableWrapper: React.FC<
    {
        isLocked: boolean;
        children: React.ReactNode;
        editableFields?: boolean;
    }
> = (
    {
        isLocked,
        children,
        editableFields = false
    }
) => {
        const { translations } = useTranslation();
        const { uiLockType } = useAppSelector((state: RootState) => state.campaignEditorState);
        const contentRef = useRef<HTMLDivElement>(null);

        useEffect(() => {
            if (contentRef.current && isLocked && !editableFields) {
                const focusableSelectors =
                    'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])';
                const elements = contentRef.current.querySelectorAll<HTMLElement>(focusableSelectors);

                elements.forEach((el) => {
                    el.setAttribute('tabindex', '-1');
                });

                return () => {
                    elements.forEach((el) => {
                        el.removeAttribute('tabindex');
                    });
                };
            }
            return;
        }, [isLocked, editableFields]);

        return (
            <Box position="relative">
                <Box
                    ref={contentRef}
                    sx={{
                        opacity: isLocked && !editableFields ? 0.5 : 1,
                        minHeight: isLocked ? 'calc(100vh - 315px)' : '',
                        pointerEvents: isLocked && !editableFields ? 'none' : 'auto',
                    }}
                    aria-hidden={isLocked && !editableFields}
                >
                    {children}
                </Box>

                {isLocked && (
                    <LockedPaper>
                        <Icons.LockOutlined />
                        {
                            uiLockType === 'experiment' &&
                            <>
                                <Typography>
                                    {translations.campaignEditor!.experimentLockedTitle}
                                </Typography>
                                <Typography>
                                    {translations.campaignEditor!.experimentLockedDescription}
                                </Typography>
                            </>
                        }
                        {
                            uiLockType === 'preview' &&
                            <>
                                <Typography>
                                    {translations.campaignEditor!.campaignPreviewLockedTitle}
                                </Typography>
                                <Typography>
                                    {translations.campaignEditor!.campaignPreviewLockedDescription}
                                </Typography>
                            </>
                        }
                    </LockedPaper>
                )}
            </Box>
        );
    };

export default LockableWrapper;
