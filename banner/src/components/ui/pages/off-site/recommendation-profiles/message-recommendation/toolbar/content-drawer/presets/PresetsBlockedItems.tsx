import { debounce } from 'lodash';
import { useFormikContext } from 'formik';
import { setWindowItem } from '@/store/windowStore';
import React, { useCallback, useMemo } from 'react';
import { decodeHtmlEntities } from '@/utils/string';
import Icons from '@/components/ui/common/elements/Icons';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import TextField from '@/components/ui/common/elements/input/TextField';
import { useAppDispatch, useAppSelector, useTranslation } from '@/store';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import useKeyboardShortcutHandler from '@/hooks/useKeyboardShortcutHandler';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { getBlockedItemsSearchProductsAction, getRecommendedProductsAction } from '@/store/email-recommendation-products/action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { Chip, ChipWrapper, FormControl } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/presets/styles/PresetsBlockedItems.style';

// Stable empty-object reference so `blockedItemsMap` doesn't need its own
// useMemo just to avoid a new {} on every render.
const EMPTY_BLOCKED_ITEMS: Record<string, { id: string; label: string }> = {};

const PresetsBlockedItems: React.FC = () => {
    const { values, errors, touched, setFieldTouched, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const searchProducts = useSyncExternalWindowStore('emailRecommendationsBlockedItemsSearch');
    const blockedItems = useSyncExternalWindowStore('emailRecommendationsBlockedItems');
    const blockedItemsMap = blockedItems ?? EMPTY_BLOCKED_ITEMS;
    const { isSearchProductLoading } = useAppSelector((state) => state.emailRecommendationProductsState);
    const handleEnterKeyDown = useKeyboardShortcutHandler({ bindings: [{ key: 'Enter', preventDefault: true }] });

    const refreshPreview = (values: FormData) => {
        if (values.recType === 'custom') return;
        appDispatch(getRecommendedProductsAction({ ...values }, 'preset-blocked'));
    };

    const selectedProducts = useMemo(
        () =>
            (values.presets?.blockedItems ?? [])
                .map(id => blockedItemsMap[id])
                .filter(Boolean),
        [values.presets?.blockedItems, blockedItemsMap]
    );

    const autocompleteProducts = useMemo(() => {
        const map = new Map<string, { id: string; label: string }>();

        // Keep API order
        (searchProducts?.results ?? []).forEach(({ uid, name }) =>
            map.set(uid, {
                id: uid,
                label: decodeHtmlEntities(name),
            }),
        );

        // Append only selected items that aren't already in the search results
        [...selectedProducts]
            .sort((a, b) => a.label.localeCompare(b.label))
            .forEach(product => {
                if (!map.has(product.id)) {
                    map.set(product.id, {
                        ...product,
                        label: decodeHtmlEntities(product.label),
                    });
                }
            });

        return Array.from(map.values());
    }, [searchProducts, selectedProducts]);

    const updateBlockedItemsCache = (items: { id: string; label: string }[]) => {
        setWindowItem(
            'emailRecommendationsBlockedItems',
            Object.fromEntries(items.map(item => [item.id, item]))
        );
    };

    const handleInputChange = (_: React.SyntheticEvent, inputValue: string) => {
        const trimmedValue = inputValue.trim();
        appDispatch(getBlockedItemsSearchProductsAction({
            q: trimmedValue,
            filter: values.filter || {},
            boost: values.boost || {}
        }));
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedOnInputChange = useCallback(debounce(handleInputChange, 300), []);

    return (
        <FormControl>
            <label htmlFor='presets.blockedItems'>{translations.marketingAutomation!.presetsBlockedItemsLabel}</label>
            <Autocomplete
                multiple
                id='presets.blockedItems'
                onKeyDown={handleEnterKeyDown}
                options={autocompleteProducts}
                value={selectedProducts}
                loading={isSearchProductLoading}
                filterOptions={(options) => options}
                onInputChange={debouncedOnInputChange}
                onChange={async (_, value: any) => {
                    await setFieldValue('presets.blockedItems', value.map((v: any) => String(v.id)));
                    setFieldTouched('presets.blockedItems', true, false);
                    updateBlockedItemsCache(value);
                    const updatedValues = { ...values, presets: { ...values.presets, blockedItems: value.map((v: any) => String(v.id)) } as NonNullable<FormData['presets']> };
                    refreshPreview(updatedValues);
                }}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                renderTags={() => null}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        size="small"
                        fullWidth
                        name="presets.blockedItems"
                        variant="outlined"
                        error={!!((errors as any).presets?.blockedItems && (touched as any).presets?.blockedItems)}
                        placeholder={translations.marketingAutomation!.presetsBlockedItemsPlaceholder}
                    />
                )}
            />
            <ChipWrapper>
                {values.presets?.blockedItems?.map((productUid: string) => {
                    const label = decodeHtmlEntities(blockedItemsMap[productUid]?.label ?? productUid);
                    return (
                        <Chip
                            key={productUid}
                            label={label}
                            onDelete={async () => {
                                const updated = values.presets?.blockedItems?.filter((uid: string) => uid !== productUid) || [];
                                await setFieldValue('presets.blockedItems', updated);
                                setFieldTouched('presets.blockedItems', true, false);
                                const updatedBlockedItems = (values.presets?.blockedItems || []).filter(uid => uid !== productUid);
                                updateBlockedItemsCache(updatedBlockedItems.map(id => blockedItemsMap[id]));
                                const updatedValues = { ...values, presets: { ...values.presets, blockedItems: updated } as NonNullable<FormData['presets']> };
                                refreshPreview(updatedValues);
                            }}
                            deleteIcon={<Icons.Close />}
                            size='small'
                        />
                    );
                })}
            </ChipWrapper>
            {(!values.presets?.blockedItems || values.presets.blockedItems.length === 0) &&
                <NoDataBox text={translations.marketingAutomation!.presetsBlockedItemsNoDataLabel} />
            }
        </FormControl>
    );
};

export default PresetsBlockedItems;
