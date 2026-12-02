import debounce from 'lodash/debounce';
import { useFormikContext } from 'formik';
import { ChangeEvent, useMemo } from 'react';
import TextField from '@/components/ui/common/elements/input/TextField';
import { useAppDispatch, useTranslation, useAppSelector } from '@/store';
import { setCustomDynamicSearchValueAction } from '@/store/email-recommendation-editor/action';
import { getProductListAction, setPreviewSearchTermAction } from '@/store/email-recommendation-products/action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { SeedContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/menubar/styles/CustomSelector.style';

const DynamicSelector: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const previewSearchTerm = useAppSelector((state) => state.emailRecommendationProductsState.previewSearchTerm);

    const debouncedSearch = useMemo(
        () =>
            debounce((value: string) => {
                appDispatch(
                    getProductListAction(values.recType === 'custom', {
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
                    placeholder={translations.marketingAutomation!.formSeedProductSearchBoxPlaceholder}
                />
            </SeedContainer>
        </>
    );
};

export default DynamicSelector;
