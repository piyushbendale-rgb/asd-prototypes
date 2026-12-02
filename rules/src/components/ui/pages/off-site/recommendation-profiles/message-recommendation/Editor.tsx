import React, { useEffect } from 'react';
import { useAppDispatch } from '@/store';
import { useFormikContext } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import { getPinProductsAction } from '@/store/email-recommendation-products/action';
import Toolbar from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/Index';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import RecommendationsPreview from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/Index';
import { fetchMissingFieldStatsAction, setAllowedFeaturesAction, updateTabValidationStateAction } from '@/store/email-recommendation-editor/action';

const Editor: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { values, errors, touched } = useFormikContext<FormData>();

    useEffect(() => {
        appDispatch(setAllowedFeaturesAction(values.recType, values.trendingType));
    }, [appDispatch, values.recType, values.trendingType]);

    useEffect(() => {
        appDispatch(updateTabValidationStateAction(errors, touched));
    }, [appDispatch, errors, touched]);

    useEffect(() => {
        const initPersonalizationEditor = async () => {
            appDispatch(getPinProductsAction(values.pinningRules));
            appDispatch(fetchMissingFieldStatsAction(values.filter.rules, values.boost?.rules));
            appDispatch(setAllowedFeaturesAction(values.recType, values.trendingType));
        };
        initPersonalizationEditor();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <>
            <Box sx={{ display: 'flex', height: '100%' }}>
                <Toolbar />
                <RecommendationsPreview />
            </Box>
        </>
    );
};

export default Editor;
