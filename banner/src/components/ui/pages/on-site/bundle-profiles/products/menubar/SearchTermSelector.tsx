import { useFormikContext } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import { useAppDispatch, useAppSelector, useTranslation } from '@/store';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import { setPreviewSearchTermsAction, getRecommendedProductsAction } from '@/store/bundle-recommendation-products/action';
import { SeedContainer, Chip, ChipWrapper } from '@/components/ui/pages/on-site/bundle-profiles/products/menubar/styles/SearchTermSelector.style';

const SearchTermSelector: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const { searchCrossSellTerms, previewSearchTerms } = useAppSelector((state) => state.bundleRecommendationProductsState);

    const refreshPreview = (updatedSearchTerms: string[]) => {
        appDispatch(setPreviewSearchTermsAction(updatedSearchTerms));
        appDispatch(getRecommendedProductsAction({ ...values }, 'preview'));
    };

    return (
        <SeedContainer>
            <Autocomplete
                multiple
                freeSolo
                autoHighlight
                options={searchCrossSellTerms?.map(term => ({ label: term, id: term })) ?? []}
                value={previewSearchTerms?.map(term => ({ label: term, id: term })) ?? []}
                getOptionLabel={(option: any) => option?.label || ''}
                renderTags={() => null}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                onChange={(_, value) => {
                    const searchTerms = (value as { label: string, id: string }[]).map(v => v.id).filter(Boolean);
                    refreshPreview(searchTerms);
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        fullWidth
                        size='small'
                        name='seed-search-term-selector'
                        variant='outlined'
                        placeholder={translations.recommendationProfiles!.recsPreviewSearchBoxPlaceholderForSearchTerm}
                    />
                )}
            />
            <ChipWrapper>
                {previewSearchTerms.map((searchTerm: string) => (
                    <Chip
                        key={searchTerm}
                        label={searchTerm}
                        onDelete={() => {
                            const updated = previewSearchTerms.filter((term: string) => term !== searchTerm);
                            refreshPreview(updated);
                        }}
                        deleteIcon={<Icons.Close />}
                        size='small'
                    />
                ))}
            </ChipWrapper>
        </SeedContainer>
    );
};

export default SearchTermSelector;
