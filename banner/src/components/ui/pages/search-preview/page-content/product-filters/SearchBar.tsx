import { useRouter } from 'next/router';
import { useRef, useState } from 'react';
import { setSearchQueryAction } from '@/store/search-preview/action';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { useAppSelector, RootState, useAppDispatch, useTranslation, useSelectedWebsite } from '@/store';
import { ProductSearch } from '@/components/ui/pages/search-preview/page-content/product-filters/styles/SearchBar.style';

const MAX_LENGTH = 256;

const ProductSearchBar = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const website = useSelectedWebsite();
    const { previewProducts: { searchQuery }, isLoading } = useAppSelector((state: RootState) => state.searchPreviewState);
    const [error, setError] = useState<string>('');
    const ref = useRef<HTMLInputElement>(null);

    if (ref.current && searchQuery && !isLoading) ref.current.value = searchQuery;

    const isValidQuery = (value: string) => {
        if (value.length <= MAX_LENGTH) {
            setError('');
            return true;
        }

        setError(translations.application!.validations.maxLength.replace('__length__', MAX_LENGTH.toString()));
        return false;
    };

    const handleSearch = () => {
        const value = (ref.current?.value ?? '').trim();
        if (!isValidQuery(value)) return;

        appDispatch(setSearchQueryAction(value));
        router.push({
            pathname: router.pathname,
            query: { siteId: website.siteId, ...(value ? { q: encodeURIComponent(value) } : {}) },
        }, undefined, { shallow: true });
    };

    const handleClear = () => {
        if (ref.current) {
            setError('');
            ref.current.value = '';
            router.push({
                pathname: router.pathname,
                query: { siteId: website.siteId } // resetting all params on search
            }, undefined, { shallow: true });
            appDispatch(setSearchQueryAction(''));
        }
    };

    const handleSearchKeyDown = useKeyboardShortcutHandler({ bindings: [{ key: 'Enter', handler: handleSearch }] });

    return (
        <ProductSearch
            inputRef={ref}
            size='small'
            variant='outlined'
            disabled={isLoading}
            placeholder={translations.searchPreview!.productSearchLabel}
            defaultValue={searchQuery}
            onChange={(e) => isValidQuery(e.target.value)}
            error={!!error}
            helperText={error}
            onKeyDown={handleSearchKeyDown}
            InputProps={{
                endAdornment: (
                    <>
                        <IconButton
                            icon='Search'
                            sx={{ p: 0, mr: '10px' }}
                            disabled={isLoading}
                            onClick={handleSearch}
                        />
                        {searchQuery && (
                            <IconButton
                                icon='Clear'
                                sx={{ p: 0, mr: '10px' }}
                                disabled={isLoading}
                                onClick={handleClear}
                            />
                        )}
                    </>
                ),
            }}
        />
    );
};

export default ProductSearchBar;
