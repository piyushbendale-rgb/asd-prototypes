import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { NumberTextField } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/layout/NumberTextField';
import { Container, Note, SectionTitle } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/layout/styles/LayoutEmail.style';

const EmailLayoutTab = () => {
    const { values } = useFormikContext<FormData>();
    const { translations } = useTranslation();

    return (
        <Box>
            <NumberTextField
                value={values.layoutSettings?.mobileBreakPoint ?? null}
                name='mobileBreakPoint'
                id='mobileBreakPoint'
                label={translations.marketingAutomation!.formEmailDesktopMobileBreakpoint}
                addEndPx
                min={1}
                max={99999999}
                defaultValue={600}
            />
            <Note>
                {translations.marketingAutomation!.messagingRecommendationsEmailLayoutMaximumItemsNote.replace('__value__', 20)}
            </Note>
            {/* Desktop Settings Start  */}
            <Box>
                <SectionTitle>{translations.marketingAutomation!.formEmailDesktopSettingsTitle}</SectionTitle>
                <Container>
                    <NumberTextField
                        value={values.layoutSettings?.desktop.recsPerRow ?? null}
                        name='desktopRecsPerRow'
                        section='desktop'
                        id='recsPerRow'
                        label={translations.marketingAutomation!.formEmailRecommendationsPerRow}
                        min={1}
                        max={10}
                        defaultValue={4}
                    />
                    <NumberTextField
                        value={values.layoutSettings?.desktop.numRows ?? null}
                        name='desktopNumberOfRows'
                        section='desktop'
                        id='numRows'
                        label={translations.marketingAutomation!.formEmailNumberOfRows}
                        min={1}
                        max={Math.floor(20 / values.layoutSettings.desktop.recsPerRow)}
                        defaultValue={1}
                    />
                    <NumberTextField
                        value={values.layoutSettings?.desktop.cellPadding ?? null}
                        name='desktopCellPadding'
                        section='desktop'
                        id='cellPadding'
                        label={translations.marketingAutomation!.formEmailCellPadding}
                        addEndPx
                        min={1}
                        max={99999999}
                        defaultValue={0}
                    />
                </Container>
            </Box>
            {/* Desktop Settings End  */}
            {/* Mobile Settings Start  */}
            <Box>
                <SectionTitle>{translations.marketingAutomation!.formEmailMobileSettingsTitle}</SectionTitle>
                <Container>
                    <NumberTextField
                        value={values.layoutSettings?.mobile.recsPerRow ?? null}
                        name='mobileRecsPerRow'
                        section='mobile'
                        id='recsPerRow'
                        label={translations.marketingAutomation!.formEmailRecommendationsPerRow}
                        min={1}
                        max={10}
                        defaultValue={2}
                    />
                    <NumberTextField
                        value={values.layoutSettings?.mobile.numRows ?? null}
                        name='mobileNumberOfRows'
                        section='mobile'
                        id='numRows'
                        label={translations.marketingAutomation!.formEmailNumberOfRows}
                        min={1}
                        max={Math.floor(20 / values.layoutSettings.mobile.recsPerRow)}
                        defaultValue={2}
                    />
                    <NumberTextField
                        value={values.layoutSettings?.mobile.cellPadding ?? null}
                        name='mobileCellPadding'
                        section='mobile'
                        id='cellPadding'
                        label={translations.marketingAutomation!.formEmailCellPadding}
                        addEndPx
                        min={0}
                        max={99999999}
                        defaultValue={0}
                    />
                </Container>
            </Box>
            {/* Mobile Settings End  */}
        </Box>
    );
};

export default EmailLayoutTab;
