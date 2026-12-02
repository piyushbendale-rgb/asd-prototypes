import React from 'react';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { AlertBox, AlertContent, AlertHeader } from '@/components/ui/pages/search-preview/page-content/preview-alerts/styles/Alert.style';

const Alert: React.FC<
    {
        alert: Array<{ header: string, content: { text: string, link?: string, linkLabel?: string }[] }>;
    }
> = (
    {
        alert
    }
) => {
        const { translations } = useTranslation();
        return (
            <AlertBox>
                <AlertHeader>
                    {alert.length > 1
                        && translations.searchPreview!.alertTitleText.replace('__alertCounts__', `${alert.length}`)}
                </AlertHeader>
                {React.Children.toArray(alert.map((alertItem) => {
                    return (
                        <AlertContent alertCount={alert.length > 1}>
                            <Typography>
                                {alert.length === 1 && alertItem.header}
                            </Typography>
                            {React.Children.toArray(alertItem.content.map((contentItem) =>
                                <Typography>
                                    {alert.length > 1 && <b>{alertItem.header} - </b>}
                                    {contentItem.link && contentItem.linkLabel
                                        ? <ReplaceStringKeyword
                                            inputText={contentItem.text}
                                            searchText={'__link__'}>
                                            <Link
                                                href={contentItem.link}
                                                label={contentItem.linkLabel}
                                                target='_blank'
                                                showIcon={true}
                                            />
                                        </ReplaceStringKeyword>
                                        : contentItem.text
                                    }
                                </Typography>
                            ))}
                        </AlertContent>
                    );
                }))}
            </AlertBox>
        );
    };

export default Alert;
