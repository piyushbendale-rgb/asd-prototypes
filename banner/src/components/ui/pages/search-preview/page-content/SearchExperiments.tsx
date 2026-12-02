import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { setExperimentVariationAction } from '@/store/search-preview/action';
import { useAppSelector, RootState, useAppDispatch, useTranslation } from '@/store';
import { Header, TabContainer, Tab } from '@/components/ui/pages/search-preview/page-content/styles/SearchExperiments.style';

const SearchExperiments = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { experimentMapById } = useAppSelector((state: RootState) => state.experimentsState);
    const { previewProducts: { merchandising }, experimentVariationId } = useAppSelector((state: RootState) => state.searchPreviewState);
    const selectedExperiment = experimentMapById[Number(merchandising?.experiments?.[0]?.experimentId ?? 0)];

    if (!selectedExperiment || merchandising?.experiments?.length === 0) return null;

    return (
        <Box mt={2}>
            <Header>
                <Typography>
                    {translations.searchPreview!.experimentLabel}
                </Typography>
                <Typography>
                    {
                        translations.searchPreview!.experimentDescription
                            .replace('__campaignName__', selectedExperiment?.originalResourceName ?? '')
                    }
                </Typography>
            </Header>

            <TabContainer>
                <Tabs
                    value={experimentVariationId}
                    onChange={(_, newValue: string) => appDispatch(setExperimentVariationAction(newValue))}
                    aria-label='experiment variations tabs'
                >
                    {
                        React.Children.toArray(selectedExperiment?.variations.map((variation, index) =>
                            <Tab
                                data-automationtestid={`variation-${index + 1}`}
                                label={
                                    translations.searchPreview!.experimentVariationLabel
                                        .replace('__variationName__', variation.name)
                                }
                                value={`${variation.id}`}
                            />
                        ))
                    }
                </Tabs>
            </TabContainer>
        </Box>
    );
};

export default SearchExperiments;
