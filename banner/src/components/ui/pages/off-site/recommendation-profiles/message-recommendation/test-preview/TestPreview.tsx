import { useFormikContext } from 'formik';
import React, { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import IFrameHTMLParser from '@/components/ui/common/iframe-html-parser/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { getTestPreviewHtmlAction } from '@/store/email-recommendation-profiles/action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import TestPreviewSkeleton from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/test-preview/TestPreviewSkeleton';
import { DesktopBody, DesktopContainer, DesktopHeader, MobileBody, MobileButton, MobileContainer, Wrapper, Tabs } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/test-preview/styles/TestPreview.style';

const TestPreview: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const [activeTabIndex, setActiveTabIndex] = useState(0);
    const appDispatch = useAppDispatch();
    const { isTestPreviewError, isTestPreviewLoading, testPreviewHtml } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);

    useEffect(() => {
        appDispatch(getTestPreviewHtmlAction(values.productCardTag, values.layoutSettings));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => setActiveTabIndex(newValue);

    return (
        <Box>
            <TestPreviewSkeleton loading={isTestPreviewLoading}>
                {isTestPreviewError && <ErrorBanner messages={[translations.marketingAutomation!.testPreviewError]} />}
                <Tabs value={activeTabIndex} onChange={handleTabChange} aria-label='test preview tabs'>
                    <Tab value={0} data-automationtestid='Desktop' label={translations.marketingAutomation!.previewDesktopTableTitle} />
                    <Tab value={1} data-automationtestid='Mobile' label={translations.marketingAutomation!.previewMobileTableTitle} />
                </Tabs>
                <TabPanel value={activeTabIndex} index={0}>
                    <Wrapper>
                        <DesktopContainer>
                            <DesktopHeader>
                                <Icons.Circle />
                                <Icons.Circle />
                                <Icons.Circle />
                            </DesktopHeader>
                            <DesktopBody>
                                {testPreviewHtml && (
                                    <IFrameHTMLParser
                                        html={testPreviewHtml}
                                    />
                                )}
                            </DesktopBody>
                        </DesktopContainer>
                    </Wrapper>
                </TabPanel>
                <TabPanel value={activeTabIndex} index={1}>
                    <Wrapper>
                        <MobileContainer>
                            <MobileBody>
                                {testPreviewHtml && (
                                    <IFrameHTMLParser
                                        html={testPreviewHtml}
                                    />
                                )}
                            </MobileBody>
                            <MobileButton></MobileButton>
                        </MobileContainer>
                    </Wrapper>
                </TabPanel>
            </TestPreviewSkeleton>
        </Box >
    );
};

export default TestPreview;
