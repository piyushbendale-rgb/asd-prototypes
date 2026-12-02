import theme from '@/components/theme';
import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { SearchConfiguration } from '@/models/SearchConfigurations';
import SearchConfigurationName from '@/enums/search-configuration-name';
import SearchConfigurationType from '@/enums/search-configuration-type';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MarketingButton from '@/components/ui/common/marketing-button/Index';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { useAppDispatch, useTranslation, useSearchConfigurations, useFeeds } from '@/store';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { ContainerBox, ContentBox, LeftContentBox, Button } from '@/components/ui/pages/search-optimizations/nlp/styles/EnableDisableNlp.style';
import { createOrUpdateMultipleSearchConfigurationsAction, getSearchConfigurationsAction, setFormAction } from '@/store/search-configurations/action';

const EnableDisabledNlp: React.FC<
    {
        isEnabled: boolean,
    }
> = (
    {
        isEnabled
    }
) => {
        const appDispatch = useAppDispatch();
        const firstFeed = useFeeds().firstFeed;
        const { translations } = useTranslation();
        const [isSaving, setIsSaving] = useState(false);
        const { searchConfigurations } = useSearchConfigurations();

        const onClickDisable = async () => {
            try {
                setIsSaving(true);
                const configurations: Array<SearchConfiguration> = [
                    {
                        feedId: firstFeed?.id ?? 0,
                        type: SearchConfigurationType.INDEX,
                        name: SearchConfigurationName.NLP_V1_SUMMARIZATION_ENABLED,
                        value: '0'
                    }
                ];
                await appDispatch(createOrUpdateMultipleSearchConfigurationsAction(configurations, translations.nlp!.enableFormNlpSnackbarDisabledLabel));
            } catch (error) {
                await appDispatch(getSearchConfigurationsAction());
            } finally {
                setIsSaving(false);
            }
        };

        return <ContainerBox>
            <Box>
                <Typography data-automationtestid='nlp-banner-header'>
                    {translations.nlp!.nlpEnableBannerHeader}
                </Typography>
                <Icons.SparkleSecondaryMain />
            </Box>
            <ContentBox>
                <LeftContentBox>
                    <Box>
                        <Typography data-automationtestid='nlp-banner-title'>
                            {!isEnabled
                                ? translations.nlp!.nlpEnableBannerTitle
                                : translations.nlp!.nlpDisableBannerTitle}
                        </Typography>
                        <Typography data-automationtestid='nlp-banner-subtitle'>
                            {!isEnabled
                                ? translations.nlp!.nlpEnableBannerSubtitle
                                : <ReplaceStringKeyword
                                    inputText={translations.nlp!.nlpDisableBannerSubtitle}
                                    searchText='__Field_Description__'
                                >
                                    <span style={{ color: theme.palette.accent2.main }}>
                                        {searchConfigurations?.[SearchConfigurationName.NLP_V1_SUMMARIZATION_INPUT_FIELD]?.value ?? ''}
                                    </span>
                                </ReplaceStringKeyword>}
                        </Typography>
                        {isEnabled
                            ? <MarketingButton
                                disabled={isSaving}
                                onClick={onClickDisable}
                                data-automationtestid='disable-button'
                                startIcon={isSaving ?
                                    <CircularProgress size={20} color="secondary" />
                                    : <Icons.SparkleSecondaryMain />}>
                                {translations.nlp!.disableNLPButtonLabel}
                            </MarketingButton>
                            : <Button
                                onClick={() => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }))}
                                startIcon={<Icons.SparkleWhite />}
                                data-automationtestid='activenow-button'
                                variant='contained'>
                                {translations.nlp!.activateNowButtonLabel}
                            </Button>}
                    </Box>
                </LeftContentBox>
            </ContentBox>
        </ContainerBox>;
    };

export default EnableDisabledNlp;
