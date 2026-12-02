import React, { useState } from 'react';
import { isEmpty } from '@/utils/object';
import { getUTCDate } from '@/utils/date';
import { SecretKey } from '@/enums/SecretKey';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import InfoSkeleton from '@/components/ui/application/top-nav/info/Skeleton';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { RootState, useAppSelector, useFeeds, useSelectedWebsite, useTranslation } from '@/store';
import { CopiedTitle, GridContainer, Header, Row, Title, InfoButton } from '@/components/ui/application/top-nav/info/styles/InfoPopover.style';

const InfoPopover: React.FC<
    {
        onClose: () => void,
    }
> = (
    {
        onClose,
    }
) => {
        const { translations } = useTranslation();
        const [copiedRow, setCopiedRow] = useState<string | null>(null);
        const [copyAll, setCopyAll] = useState(false);
        const selectedWebsite = useSelectedWebsite();
        const { firstFeed, dataSyncFeed } = useFeeds();
        const { servicePlan } = useAppSelector((state: RootState) => state.servicePlanState);
        const secretKey = useAppSelector((state: RootState) => state.secretsState.values[SecretKey.WEBSITE_SECRET_KEY]);

        const websiteInfo = {
            name: { value: selectedWebsite.name, copy: true, masked: false },
            websiteId: { value: selectedWebsite.id, copy: true, masked: false },
            feedId: { value: firstFeed.id, copy: true, masked: false },
            siteId: { value: selectedWebsite.siteId, copy: true, masked: false },
            websiteKey: { value: selectedWebsite.key, copy: false, masked: false },
            secretKey: { value: secretKey, copy: true, masked: true },
            priorityType: { value: selectedWebsite.priorityType, copy: false, masked: false },
            currency: { value: selectedWebsite.currencyCode, copy: false, masked: false },
            format: { value: firstFeed.format, copy: false, masked: false },
            updateInterval: { value: translations.topNavigation!['update-interval-' + firstFeed.updateIntervalMinutes] || '', copy: false, masked: false },
            indexStatus: { value: dataSyncFeed.indexStatus, copy: false, masked: false },
            lastIndex: { value: getUTCDate(dataSyncFeed.lastIndexed ?? ''), copy: false, masked: false },
            nextIndex: { value: getUTCDate(dataSyncFeed.nextIndexTime ?? ''), copy: false, masked: false },
            chargebeeCompanyId: { value: servicePlan?.companyId, copy: true, masked: false },
            chargebeeSubscriptionId: { value: servicePlan?.subscriptionId, copy: true, masked: false },
            chargebeeSubscriptionStatus: { value: servicePlan?.subscriptionStatus, copy: false, masked: false },
            chargebeeDunningStatus: { value: servicePlan?.dunningStatus, copy: false, masked: false },
            extractorSize: { value: selectedWebsite.extractorSize, copy: false, masked: false },
            transformerSize: { value: selectedWebsite.transformerSize, copy: false, masked: false }
        };

        const maxRows = 10;
        const numColumns = Math.ceil(Object.keys(websiteInfo).length / maxRows);
        const columns = Array.from({ length: numColumns }, (_, colIndex) =>
            Object.entries(websiteInfo).slice(colIndex * maxRows, (colIndex + 1) * maxRows)
        );

        // TODO: Admin Action
        const copyWebsiteInfo = async () => {
            const info = `${translations.topNavigation!.name}: ${websiteInfo.name.value}, ${translations.topNavigation!.siteId}: ${websiteInfo.siteId.value}, ${translations.topNavigation!.websiteId}: ${websiteInfo.websiteId.value}, ${translations.topNavigation!.feedId}: ${websiteInfo.feedId.value}`;
            await navigator.clipboard.writeText(info);
            setCopyAll(true);
        };

        const copyToClipboard = async (key: string, value: string) => {
            await navigator.clipboard.writeText(value?.toString());
            setCopiedRow(key);
        };

        const handleAnimationEnd = (key: string) => copiedRow === key && setCopiedRow(null);

        return (
            <>
                <Header>
                    <Box>
                        <Title >
                            {translations.topNavigation!.InfoContentTitle}
                        </Title>
                        <InfoButton
                            onClick={() => copyWebsiteInfo()}
                            size='small'
                            variant='outlined'
                            disabled={selectedWebsite.siteId === '' && isEmpty(firstFeed)}
                            endIcon={<Icons.ContentCopy />}
                        >
                            {copyAll ?
                                <CopiedTitle onAnimationEnd={() => setCopyAll(false)}  >
                                    {translations.topNavigation!.copied}
                                </CopiedTitle> :
                                translations.topNavigation!.copyBasicInfoButtonText
                            }
                        </InfoButton>
                    </Box>
                    <IconButton icon='Close' onClick={() => onClose()} />
                </Header>
                <InfoSkeleton
                    loading={
                        selectedWebsite.siteId === ''
                        || isEmpty(firstFeed)
                        || servicePlan === null
                    }>
                    <GridContainer numColumns={numColumns}>
                        {columns.map((column, columnIndex) => (
                            <Box key={columnIndex}>
                                {column.map(([key, { value, copy, masked }]) => (
                                    <Row key={key}>
                                        <Box>
                                            {copiedRow === key ? (
                                                <CopiedTitle
                                                    onAnimationEnd={() => handleAnimationEnd(key)}
                                                    data-automationtestid="header-link-infoCopyAllButton"
                                                >
                                                    {translations.topNavigation!.copied}
                                                </CopiedTitle>
                                            ) : (
                                                <>
                                                    <strong>{translations.topNavigation![key]}:</strong>{' '}
                                                    <span>{value
                                                        ? masked
                                                            ? translations.topNavigation!.maskedValueLabel
                                                            : value
                                                        : translations.topNavigation!.notAvailable}</span>
                                                </>
                                            )}
                                        </Box>
                                        {copy && (
                                            <Icons.ContentCopy
                                                onClick={() => copyToClipboard(key, value?.toString() ?? '')}
                                                data-automationtestid="header-link-infoCopyButton"
                                            />
                                        )}
                                    </Row>
                                ))}
                            </Box>
                        ))}
                    </GridContainer>
                </InfoSkeleton>
            </>
        );
    };

export default InfoPopover;
