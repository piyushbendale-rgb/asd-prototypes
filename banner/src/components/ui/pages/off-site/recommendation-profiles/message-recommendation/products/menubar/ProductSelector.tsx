import Image from 'next/image';
import debounce from 'lodash/debounce';
import { useFormikContext } from 'formik';
import { Product } from '@/models/SearchProducts';
import Noimage from '@/assets/images/no-image.png';
import { decodeHtmlEntities } from '@/utils/string';
import React, { useCallback, useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import TextField from '@/components/ui/common/elements/input/TextField';
import { useAppDispatch, useAppSelector, useTranslation } from '@/store';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { getProductListAction, setSeedProductAction } from '@/store/email-recommendation-products/action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { SeedContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/menubar/styles/ProductSelector.style';

const ProductSelector: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { values } = useFormikContext<FormData>();
    const [searchTerm, setSearchTerm] = useState('');
    const searchProducts = useSyncExternalWindowStore('emailRecommendationsSearchProducts');
    const { isSearchProductLoading } = useAppSelector((state) => state.emailRecommendationProductsState);
    const handleEnterKeyDown = useKeyboardShortcutHandler({ bindings: [{ key: 'Enter', preventDefault: true }] });

    const handleInputChange = (_: React.SyntheticEvent, inputValue: string) => {
        const trimmedValue = inputValue.trim();
        appDispatch(getProductListAction(values.recType === 'custom', {
            q: trimmedValue,
            filter: values.filter || {},
            boost: values.boost || {}
        }));
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedOnInputChange = useCallback(debounce(handleInputChange, 300), []);

    return (
        <SeedContainer>
            <Autocomplete
                freeSolo
                onKeyDown={handleEnterKeyDown}
                options={searchProducts?.results?.slice(0, 4)?.map(product => ({
                    label: decodeHtmlEntities(product.name),
                    id: product.uid,
                    thumbnailImageUrl: product.thumbnailImageUrl,
                })) ?? []}
                disableVirtualization
                loading={isSearchProductLoading}
                getOptionLabel={() => searchTerm}
                onInputChange={debouncedOnInputChange}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                renderOption={(renderProps, field) => {
                    const { thumbnailImageUrl } = field as { label: string; id: string; thumbnailImageUrl?: string };
                    const props = renderProps as React.HTMLAttributes<HTMLDivElement>;
                    return (
                        <Box
                            component='li'
                            sx={{ gap: '22px' }}
                            {...props}
                            key={field.id}
                        >
                            <Image
                                unoptimized
                                width='50'
                                height='50'
                                src={thumbnailImageUrl ?? Noimage.src}
                                alt={field.label}
                            />
                            {field.label}
                        </Box>
                    );
                }}
                onChange={(_, value) => {
                    const product = searchProducts?.results.find(f => f.uid === (value as { label: string; id: string })?.id) as Product;
                    appDispatch(setSeedProductAction(product, values));
                    setSearchTerm('');
                }}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        fullWidth
                        size='small'
                        name='seed-product-selector'
                        variant='outlined'
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder={translations.marketingAutomation!.recsPreviewSearchBoxPlaceholderForProduct}
                    />
                )}
            />
        </SeedContainer>
    );
};

export default ProductSelector;
