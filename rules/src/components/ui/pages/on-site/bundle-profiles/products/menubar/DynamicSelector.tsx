import debounce from 'lodash/debounce';
import { useFormikContext } from 'formik';
import { ChangeEvent, useMemo } from 'react';
import TextField from '@/components/ui/common/elements/input/TextField';
import { useAppDispatch, useTranslation, useAppSelector } from '@/store';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import { setCustomDynamicSearchValueAction } from '@/store/bundle-recommendation-editor/action';
import { getProductListAction, setPreviewSearchTermAction } from '@/store/bundle-recommendation-products/action';
import { SeedContainer } from '@/components/ui/pages/on-site/bundle-profiles/products/menubar/styles/CustomSelector.style';

const DynamicSelector: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const previewSearchTerm = useAppSelector((state) => state.bundleRecommendationProductsState.previewSearchTerm);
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
                    size='small'
                    variant='outlined'
                    fullWidth
                    value={previewSearchTerm}
                    name="searchForCustomDynamic"
                    onChange={handleInputChange}
                    onKeyDown={handleEnterKeyDown}
                    placeholder={translations.bundleProfiles!.formSeedProductSearchBoxPlaceholder}
                />
            </SeedContainer>
        </>
    );
};

export default DynamicSelector;
