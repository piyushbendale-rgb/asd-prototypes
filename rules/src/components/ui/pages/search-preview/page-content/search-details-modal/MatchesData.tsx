import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { ViewMore } from '@/components/ui/pages/search-preview/page-content/search-details-modal/styles/Index.style';
import { ChipBox, ChipItem } from '@/components/ui/pages/search-preview/page-content/search-details-modal/styles/MatchesData.style';

type EnrichmentType = 'colors' | 'synonyms';

type MatchResult = {
    q: string;
    fields: string;
    analyzed: boolean;
    synonyms: string[];
    partial: boolean;
};


const MatchesData = () => {
    const { translations } = useTranslation();
    const { previewProducts: { synonymData }, selectedProduct } = useAppSelector((state: RootState) => state.searchPreviewState);
    const [expandedRows, setExpandedRows] = useState<{ [key: number]: boolean }>({});

    const toggleExpand = (index: number) => {
        setExpandedRows(prevState => ({
            ...prevState,
            [index]: !prevState[index],
        }));
    };

    const FIELD_LIMIT = 10;

    const getEnrichmentIcon = (enrichmentType: EnrichmentType) => {
        switch (enrichmentType) {
            case 'colors':
                return <Icons.ColorLensOutlinedIcon />;
            case 'synonyms':
                return <Icons.SynonymsOutlinedIcon />;
            default:
                return;
        }
    };

    const collapseMatchExplain = (explain: MatchResult[]) => {
        const explains: Record<string, MatchResult & { fields: string[] }> = {};
        explain.forEach((row) => {
            const uniqueKey = JSON.stringify([row.q, row.synonyms, row.analyzed, row.partial]);
            explains[uniqueKey] = explains[uniqueKey] || {
                q: row.q,
                fields: [],
                synonyms: row.synonyms,
                analyzed: row.analyzed,
                partial: row.partial,
            };
            explains[uniqueKey].fields.push(row.fields);
        });
        return Object.keys(explains).map((k) => explains[k]);
    };

    const buildMatchesData = () => {
        const fields = selectedProduct?.explain?.match?.fields || [];
        const matches: MatchResult[] = [];
        const removeMatchXs = (word: string) => (word.charAt(0) === 'x' && word.charAt(word.length - 1) === 'x')
            ? word.substring(1, word.length - 1)
            : word;

        fields.forEach(field => {
            field.matches.forEach(fieldCentricMatch => {
                const synonyms: string[] = [];
                let query = fieldCentricMatch.q;

                if (fieldCentricMatch?.reason?.type === 'synonym' && fieldCentricMatch.reason.source) {
                    fieldCentricMatch.reason.source.forEach(synonym => synonyms.push(synonym));

                    if (query === synonymData.queryTimeSynonyms?.[0].replacement && synonymData.queryTimeSynonyms?.[0].type === 'exact-match') {
                        query = removeMatchXs(query);
                    }
                }

                matches.push({
                    q: query.toLowerCase(),
                    fields: field.field,
                    analyzed: fieldCentricMatch.analyzed,
                    synonyms: synonyms,
                    partial: fieldCentricMatch.partial,
                });
            });
        });

        return collapseMatchExplain(matches).sort((a, b) =>
            a.q < b.q ? -1 : a.q > b.q ? 1 : a.synonyms.length ? (b.synonyms.length ? 0 : 1) : b.synonyms.length ? -1 : 0
        );
    };

    const matches = buildMatchesData();
    const hasPartials = matches.some((m) => m.partial);
    const hasSynonyms = matches.some((m) => m.synonyms && m.synonyms.length > 0);

    const columns: Array<{ header: string; accessorKey: string; size: number; }> = [
        {
            header: translations.searchPreview!.matchTabSearchQuery,
            accessorKey: 'field',
            size: 100,
        },
        ...(hasSynonyms ? [{
            header: translations.searchPreview!.matchTabSynonym,
            accessorKey: 'synonymsField',
            size: 100,
        }] : []),
        {
            header: translations.searchPreview!.matchTabMatches,
            accessorKey: 'value',
            size: 200,
        },
        ...(hasPartials ? [{
            header: translations.searchPreview!.matchTabPartialMatch,
            accessorKey: 'partiallyMatchField',
            size: 100,
        }] : []),
    ];

    const rows = matches.map((match, index) => {
        const fieldsWithoutSummary = match.fields.filter((field) => field !== 'description_summary');
        const isLongList = fieldsWithoutSummary.length > FIELD_LIMIT;

        // Display full or limited fields based on expanded state
        const displayedFields = expandedRows[index]
            ? fieldsWithoutSummary
            : fieldsWithoutSummary.slice(0, FIELD_LIMIT);

        const dataEnrichmentFields = displayedFields.filter(field => field.startsWith('enrichments.'));
        const regularFields = displayedFields.filter(field => !field.startsWith('enrichments.'));

        const hasNLP = match.fields.includes('description_summary');

        return {
            field: match.q,
            ...(hasSynonyms ?
                { synonymsField: match.synonyms.map((synonym, index) => (<Box key={index}>→ {synonym}</Box>)) }
                : {}
            ),
            value: (
                <>
                    {regularFields.length > 0 && regularFields.join(', ')}

                    {(dataEnrichmentFields.length > 0 || hasNLP) && (
                        <>
                            {regularFields.length > 0 && ', '}
                            <ChipBox>
                                {dataEnrichmentFields.map((field) => {
                                    const enrichmentType = field.split('.')[1] as EnrichmentType;
                                    return (
                                        <ChipItem
                                            key={`${field}-${enrichmentType}`}
                                            label={`${translations.searchPreview![`enrichments-${enrichmentType}`]}`}
                                            enrichmentType={enrichmentType}
                                            deleteIcon={getEnrichmentIcon(enrichmentType)}
                                            onDelete={() => { }}
                                        />
                                    );
                                })}

                                {hasNLP && (
                                    <ChipItem
                                        key="nlp-product-discovery"
                                        label={translations.searchPreview!.nlpLogicText}
                                        enrichmentType="nlp_product_discovery"
                                        deleteIcon={<Icons.NLPOutlinedIcon />}
                                        onDelete={() => { }}
                                    />
                                )}
                            </ChipBox>
                        </>
                    )}

                    {isLongList && (
                        <ViewMore onClick={() => toggleExpand(index)} >
                            {expandedRows[index]
                                ? translations.searchPreview!.showLessLabel
                                : translations.searchPreview!.showMoreLabel}
                        </ViewMore>
                    )}
                </>
            ),

            ...(hasPartials ? { partiallyMatchField: match.partial ? String(match.analyzed) : '' } : {}),
        };
    });

    return (
        <DataTable
            columns={columns}
            data={rows}
            enablePagination={false}
            tooltipTranslations={translations.application!.dataTable}
        />
    );
};

export default MatchesData;
