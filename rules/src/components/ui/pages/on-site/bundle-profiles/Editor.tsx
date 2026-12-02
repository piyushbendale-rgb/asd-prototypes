import React, { useEffect } from 'react';
import { useAppDispatch } from '@/store';
import { useFormikContext } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import Toolbar from '@/components/ui/pages/on-site/bundle-profiles/toolbar/Index';
import { getPinProductsAction } from '@/store/bundle-recommendation-products/action';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import RecommendationsPreview from '@/components/ui/pages/on-site/bundle-profiles/products/Index';
import { fetchMissingFieldStatsAction, setAllowedFeaturesAction, updateTabValidationStateAction } from '@/store/bundle-recommendation-editor/action';

const Editor: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { values, errors, touched } = useFormikContext<FormData>();

    useEffect(() => {
        appDispatch(setAllowedFeaturesAction(values.recType, values.trendingType, values.customType));
    }, [appDispatch, values.recType, values.trendingType, values.customType]);

    useEffect(() => {
        appDispatch(updateTabValidationStateAction(errors, touched));
    }, [appDispatch, errors, touched]);

    useEffect(() => {
        const initPersonalizationEditor = async () => {
            appDispatch(getPinProductsAction(values.pinningRules));
            appDispatch(fetchMissingFieldStatsAction(values.filter.rules, values.boost?.rules));
            appDispatch(setAllowedFeaturesAction(values.recType, values.trendingType, values.customType));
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
