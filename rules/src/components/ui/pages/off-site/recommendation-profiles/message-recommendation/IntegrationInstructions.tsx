import { UserRole } from '@/enums/user-roles';
import React, { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { LayoutSettings } from '@/models/EmailRecommendationProfiles';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { getIntegrationInstructionsAction } from '@/store/email-recommendation-profiles/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation, useUserOrgRoles } from '@/store';
import { MARKETING_PROVIDERS } from '@/components/ui/pages/off-site/recommendation-profiles/constants';
import IntegrationInstructionsSkeleton from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/IntegrationInstructionsSkeleton';
import { Tabs, CodeArea, CodeAreaTitle, TabContainer, AdminIcon, SMSCodeArea } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/styles/IntegrationInstructions.style';

const COPIED_INDEX = {
    EMAIL_COPIED: 0,
    SMS_IMAGE_COPIED: 1,
    SMS_LINK_COPIED: 2
};

const IntegrationInstructions: React.FC<
    {
        tag: string;
        emailServiceProvider: string;
        layoutSettings: LayoutSettings;
    }
> = (
    {
        tag,
        emailServiceProvider,
        layoutSettings
    }
) => {
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const orgLevelRoles = useUserOrgRoles();
        const isSuperUserOrDeveloper = orgLevelRoles?.some((role) => [UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER].includes(role)) ?? false;
        const { isIntegrationsInstructionsLoading, integrationInstructions } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
        const [copiedIndex, setCopiedIndex] = useState(-1);
        const isDotDigital = emailServiceProvider.toLowerCase() === MARKETING_PROVIDERS.dotdigital;
        const isKlaviyo = emailServiceProvider.toLowerCase() === MARKETING_PROVIDERS.klaviyo;
        const isYotpo = emailServiceProvider.toLowerCase() === MARKETING_PROVIDERS.yotpo;
        const cordial = emailServiceProvider.toLowerCase() === MARKETING_PROVIDERS.cordial;
        const isOmniSend = emailServiceProvider.toLowerCase() === MARKETING_PROVIDERS.omnisend;
        const showEmailTab = ((isSuperUserOrDeveloper && isDotDigital) || isKlaviyo || isYotpo || cordial || isOmniSend);
        const [activeTabIndex, setActiveTabIndex] = useState(showEmailTab ? 0 : 1);

        useEffect(() => {
            appDispatch(getIntegrationInstructionsAction(tag, emailServiceProvider, layoutSettings, showEmailTab));
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        const handleTabChange = (event: React.SyntheticEvent, newValue: number) => setActiveTabIndex(newValue);

        const handleCopy = (value: string, index: number) => {
            navigator.clipboard.writeText(value);
            setCopiedIndex(index);
        };

        return (
            <Box>
                <IntegrationInstructionsSkeleton loading={isIntegrationsInstructionsLoading}>
                    <Tabs value={activeTabIndex} onChange={handleTabChange} aria-label='template instruction tabs'>
                        {showEmailTab &&
                            <Tab value={0} data-automationtestid='Email' label={
                                <Box display="flex" alignItems="center" gap={0.5}>
                                    {translations.marketingAutomation!.integrationInstructionsEmailSectionTabTitle}
                                    {isDotDigital && <AdminIcon> <Icons.LockOutlined /> </AdminIcon>}
                                </Box>
                            } />
                        }
                        <Tab value={1} data-automationtestid='SMS' label={translations.marketingAutomation!.integrationInstructionsSMSSectionTabTitle} />
                    </Tabs>
                    {showEmailTab &&
                        <TabPanel value={activeTabIndex} index={0}>
                            <TabContainer>
                                <CodeAreaTitle>
                                    <Box>
                                        <Typography sx={{ fontWeight: 500 }}>{translations.marketingAutomation!.integrationInstructionsEmailSectionTitle}</Typography>
                                        <Typography sx={{ fontSize: '14px' }}>{translations.marketingAutomation!.integrationInstructionsEmailSectionDescription}</Typography>
                                    </Box>
                                    <Button
                                        variant='outlined'
                                        onClick={() => handleCopy(integrationInstructions.email, COPIED_INDEX.EMAIL_COPIED)}
                                        endIcon={<Icons.CopyAllOutlined />}>
                                        {copiedIndex === COPIED_INDEX.EMAIL_COPIED
                                            ? translations.marketingAutomation!.integrationInstructionsDialogCopyButtonCopiedLabel
                                            : translations.marketingAutomation!.integrationInstructionsDialogCopyButtonLabel
                                        }
                                    </Button>
                                </CodeAreaTitle>
                                <CodeArea>{integrationInstructions.email}</CodeArea>
                            </TabContainer>
                        </TabPanel>
                    }
                    <TabPanel value={activeTabIndex} index={1}>
                        <TabContainer>
                            <CodeAreaTitle>
                                <Box>
                                    <Typography sx={{ fontWeight: 500 }}>{translations.marketingAutomation!.integrationInstructionsSMSSectionTitle1}</Typography>
                                </Box>
                                <Button
                                    variant='outlined'
                                    onClick={() => handleCopy(integrationInstructions.productLink, COPIED_INDEX.SMS_LINK_COPIED)}
                                    endIcon={<Icons.CopyAllOutlined />}>
                                    {copiedIndex === COPIED_INDEX.SMS_LINK_COPIED
                                        ? translations.marketingAutomation!.integrationInstructionsDialogCopyButtonCopiedLabel
                                        : translations.marketingAutomation!.integrationInstructionsDialogCopyButtonLabel
                                    }
                                </Button>
                            </CodeAreaTitle>
                            <SMSCodeArea>{integrationInstructions.productLink}</SMSCodeArea>
                        </TabContainer>
                        {(!isDotDigital || isSuperUserOrDeveloper) &&
                            <TabContainer>
                                <CodeAreaTitle>
                                    <Box>
                                        <Typography sx={{ fontWeight: 500 }}>
                                            {translations.marketingAutomation!.integrationInstructionsSMSSectionTitle2}
                                            {isSuperUserOrDeveloper && <AdminIcon><Icons.LockOutlined /></AdminIcon>}
                                        </Typography>
                                    </Box>
                                    <Button
                                        variant='outlined'
                                        onClick={() => handleCopy(integrationInstructions.productImage, COPIED_INDEX.SMS_IMAGE_COPIED)}
                                        endIcon={<Icons.CopyAllOutlined />}>
                                        {copiedIndex === COPIED_INDEX.SMS_IMAGE_COPIED
                                            ? translations.marketingAutomation!.integrationInstructionsDialogCopyButtonCopiedLabel
                                            : translations.marketingAutomation!.integrationInstructionsDialogCopyButtonLabel
                                        }
                                    </Button>
                                </CodeAreaTitle>
                                <SMSCodeArea>{integrationInstructions.productImage}</SMSCodeArea>
                            </TabContainer>
                        }
                    </TabPanel>
                </IntegrationInstructionsSkeleton>
            </Box>
        );
    };

export default IntegrationInstructions;
