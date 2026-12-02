import debounce from 'lodash/debounce';
import { useFormikContext } from 'formik';
import { ChangeEvent, useMemo } from 'react';
import TextField from '@/components/ui/common/elements/input/TextField';
import { useAppDispatch, useTranslation, useAppSelector } from '@/store';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import { setCustomDynamicSearchValueAction } from '@/store/site-recommendation-editor/action';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { getProductListAction, setPreviewSearchTermAction } from '@/store/site-recommendation-products/action';
import { SeedContainer } from '@/components/ui/pages/on-site/recommendation-profiles/products/menubar/styles/CustomSelector.style';

const DynamicSelector: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const previewSearchTerm = useAppSelector((state) => state.siteRecommendationProductsState.previewSearchTerm);
    const handleEnterKeyDown = useKeyboardShortcutHandler({ bindings: [{ key: 'Enter', preventDefault: true }] });

    const debouncedSearch = useMemo(
        () =>
            debounce((value: string) => {
                appDispatch(
                    getProductListAction(values.customType === 'dynamic', {
                        q: value,
                        filter: values.filter || {},
                        boost: values.boost || {},
                    })
                );
            }, 300),
        [appDispatch, values]
    );

    const handleInputChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const value = e.target.value;
        appDispatch(setPreviewSearchTermAction(value));
        appDispatch(setCustomDynamicSearchValueAction(value));
        debouncedSearch(value);
    };

    return (
        <>
            <SeedContainer>
                <TextField
                    size="small"
                    variant="outlined"
                    fullWidth
                    value={previewSearchTerm}
                    name="searchForCustomDynamic"
                    onChange={handleInputChange}
                    onKeyDown={handleEnterKeyDown}
                    placeholder={translations.recommendationProfiles!.formSeedProductSearchBoxPlaceholder}
                />
            </SeedContainer>
        </>
    );
};

export default DynamicSelector;
