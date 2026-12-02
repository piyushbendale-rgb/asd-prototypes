import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import FeaturePermissionName from '@/enums/feature-permission-name';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Alert from '@/components/ui/pages/search-preview/page-content/preview-alerts/Alert';
import { useAppSelector, RootState, useTranslation, useFeaturePermissions } from '@/store';
import { HybridAlertBox } from '@/components/ui/pages/search-preview/page-content/preview-alerts/styles/Alert.style';

const PreviewAlerts = () => {
    const { translations } = useTranslation();
    const { featurePermissions } = useFeaturePermissions();
    const { previewProducts } = useAppSelector((state: RootState) => state.searchPreviewState);

    const queryReplacementObj = previewProducts?.synonymData?.queryTimeSynonyms
        ?.find((synonym) => synonym.type === 'query-replace');

    const ignoreTermsObj = previewProducts?.synonymData?.queryTimeSynonyms
        ?.find((synonym) => synonym.type === 'ignore-terms');

    const exactMatchObj = previewProducts?.synonymData?.queryTimeSynonyms
        ?.find((synonym) => synonym.type === 'exact-match');

    const getCorrectedTerms = (query: string, correctedQuery: string) => {
        const queryTerms = query.split(' '), correctedTerms = correctedQuery.split(' ');
        const corrections = queryTerms
            .map((t, i) => ({ term: t, correction: correctedTerms[i] || '' }))
            .filter(a => a.term !== a.correction);

        return corrections.map(({ term, correction }) => ({
            text: translations.searchPreview!.correctedQueryText
                .replace('__queryTerm__', term)
                .replace('__correctedTerm__', correction)
        }));
    };

    const alertsArr: Array<Array<{ header: string; content: { text: string; link?: string; linkLabel?: string }[] }>> =
        [
            // Expanded search alert
            ...(previewProducts?.query?.matchType === 'expanded'
                ? [
                    [
                        {
                            header: translations.searchPreview!.expandedSearchLabel,
                            content: [
                                {
                                    text: translations.searchPreview!.expandedSearchText
                                        .replace('__query__', previewProducts?.searchQuery)
                                }
                            ]
                        }
                    ]
                ]
                : []),

            // Corrected query alert
            ...(previewProducts?.query?.corrected?.length > 0
                ? [
                    [
                        {
                            header: translations.searchPreview!.correctedQueryLabel,
                            content: getCorrectedTerms(previewProducts.query.original, previewProducts.query.corrected)
                        }
                    ]
                ]
                : []),

            // Search redirected alert
            [
                ...(previewProducts?.merchandising?.redirect &&
                    previewProducts?.facets.every(facet => facet.facet_active === 0)
                    ? [
                        {
                            header: translations.searchPreview!.searchRedirectedLabel,
                            content: [
                                {
                                    text: translations.searchPreview!.searchRedirectedText
                                        .replace('__query__', previewProducts?.searchQuery),
                                    link: previewProducts.merchandising.redirect,
                                    linkLabel: previewProducts.merchandising.redirect
                                }
                            ]
                        }
                    ]
                    : []),

                // Personalization alert
                ...(featurePermissions[FeaturePermissionName.PERSONALIZED_SEARCH] &&
                    previewProducts?.debug?.explain?.merchandising?.isPersonalized
                    ? [
                        {
                            header: translations.searchPreview!.personalizationLabel,
                            content: [
                                {
                                    text: translations.searchPreview!.personalizationText
                                }
                            ]
                        }
                    ]
                    : []),

                // Query replacement alert
                ...(queryReplacementObj
                    ? [
                        {
                            header: translations.searchPreview!.queryReplaceLabel,
                            content: [
                                {
                                    text: translations.searchPreview!.queryReplaceText
                                        .replace('__originalTerm__', queryReplacementObj.original)
                                        .replace('__replacementTerm__', queryReplacementObj.replacement)
                                }
                            ]
                        }
                    ]
                    : []),

                // Ignore terms alert
                ...(ignoreTermsObj
                    ? [
                        {
                            header: translations.searchPreview!.ignoreTermsLabel,
                            content: [
                                {
                                    text: translations.searchPreview!.ignoreTermsText
                                        .replace('__originalTerm__', ignoreTermsObj.original)
                                }
                            ]
                        }
                    ]
                    : []),

                // Exact match alert
                ...(exactMatchObj
                    ? [
                        {
                            header: translations.searchPreview!.exactMatchLabel,
                            content: [
                                {
                                    text: translations.searchPreview!.exactMatchText
                                        .replace('__originalTerm__', exactMatchObj.original)
                                }
                            ]
                        }
                    ]
                    : [])
            ]
        ];

    return (
        <Box mt={2}>
            {previewProducts?.hybridSearchSignals?.length > 0 && (
                <HybridAlertBox>
                    <Icons.SparkleSecondaryMain fontSize='small' />
                    <Typography>
                        {translations.searchPreview!.hybridSearchText
                            .replace('__query__', previewProducts.hybridSearchSignals.join(', '))}
                    </Typography>
                </HybridAlertBox>
            )}
            {React.Children.toArray(
                alertsArr.map((alert) => (alert.length > 0 && <Alert alert={alert} />))
            )}
        </Box>
    );
};

export default PreviewAlerts;
