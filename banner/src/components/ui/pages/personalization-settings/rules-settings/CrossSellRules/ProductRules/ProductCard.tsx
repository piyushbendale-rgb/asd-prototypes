import theme from '@/components/theme';
import debounce from 'lodash/debounce';
import { CSS } from '@dnd-kit/utilities';
import { useSortable } from '@dnd-kit/sortable';
import Noimage from '@/assets/images/no-image.png';
import { getWindowItem } from '@/store/windowStore';
import Icons from '@/components/ui/common/elements/Icons';
import React, { useEffect, useRef, useState } from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import PlaceholderCard from '@/assets/images/placeholder-card.png';
import TextField from '@/components/ui/common/elements/input/TextField';
import { useAppDispatch, useAppSelector, useTranslation } from '@/store';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { getProductListAction } from '@/store/personalization-settings-product-list/action';
import { computeCrossSellProductCardOptions } from '@/store/personalization-settings-cross-sell-product-rules/action';
import SiblingPopup from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/SiblingPopup';
import { addToProductLookupResultsAction, getPersonalizationSettingsProductDetailsAction, getSiblingProductDetailsAction } from '@/store/boost-admin/action';
import { Title, SiblingsButton, Container, DeleteButton, DragIndicator, Popover, MediaContainer, ImageMediaContainer, Card } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/styles/ProductCard.style';

const EMPTY_PRODUCT_LOOKUP_RESULTS = {};

const ProductCard: React.FC<
    {
        productId: string;
        onProductChange: (_productId: string) => void;
        onProductAdd: (_productId: string) => void;
        onProductDelete: (_index?: number) => void;
        addedProducts: string[];
        isDraggable: boolean;
        sortableId: string;
    }
> = (
    {
        productId,
        onProductChange,
        onProductAdd,
        onProductDelete,
        addedProducts,
        isDraggable,
        sortableId
    }
) => {
        const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
        const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
            id: sortableId,
            transition: {
                duration: 500,
                easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            },
            animateLayoutChanges: () => false,
        });
        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const debouncedOnInputChangeRef = useRef<ReturnType<typeof debounce> | undefined>(undefined);
        const [searchTerm, setSearchTerm] = useState<string>('');
        const { isSearchingProductsLoading } = useAppSelector(state => state.personalizationSettingsProductListState);
        const { crossSellProductRules } = useAppSelector(state => state.personalizationSettingsCrossSellProductRulesState);
        const productLookupResults = useSyncExternalWindowStore('personalizationProductLookupResults') ?? EMPTY_PRODUCT_LOOKUP_RESULTS;
        const productSearch = getWindowItem('personalizationProductSearch');
        const searchProducts = productSearch?.searched ?? null;
        const defaultSearchProducts = productSearch?.default ?? null;

        // Rule products aren't always in productLookupResults yet (e.g. a CSV import whose bulk
        // detail-fetch hasn't landed) - fall back to whichever cached list happens to have it.
        const fallbackProduct = defaultSearchProducts?.resultsById[productId] ?? searchProducts?.resultsById[productId];
        const product = productLookupResults[productId] ?? (fallbackProduct && {
            id: fallbackProduct.uid,
            name: fallbackProduct.name,
            sku: fallbackProduct.sku,
            imageLink: fallbackProduct.imageUrl,
            isExcluded: false,
            isInactive: false
        });

        if (!debouncedOnInputChangeRef.current) {
            debouncedOnInputChangeRef.current = debounce(
                (_: React.SyntheticEvent, inputValue: string) => appDispatch(getProductListAction(inputValue)),
                300
            );
        }
        const debouncedOnInputChange = debouncedOnInputChangeRef.current;

        useEffect(() => () => debouncedOnInputChange.cancel(), [debouncedOnInputChange]);

        return (
            <Box
                ref={setNodeRef}
                style={{ transform: CSS.Transform.toString(transform), transition, }}
                {...attributes}
            >
                <Container>
                    <Card>
                        {isDraggable && addedProducts.length > 1 &&
                            <DragIndicator {...listeners}>
                                <Icons.DragIndicator />
                            </DragIndicator>
                        }
                        <DeleteButton onClick={() => onProductDelete()}>
                            <Icons.DeleteOutline sx={{ color: theme.palette.error.main }} />
                        </DeleteButton>
                        <Tooltip
                            placement='right'
                            title={
                                product?.sku
                                    ? <Typography sx={{ fontSize: '12px' }}>
                                        {product?.sku || ''}
                                    </Typography>
                                    : null
                            }
                        >
                            <MediaContainer>
                                <CardMedia
                                    src={product ? (product.imageLink || Noimage.src) : PlaceholderCard.src}
                                    alt={product?.name}
                                    sx={{ width: '50px', height: '50px' }}
                                />
                            </MediaContainer>
                        </Tooltip>
                        <Title>{translations.personalizationSettings!.cardProductLabel}</Title>
                        <Autocomplete
                            noOptionsText={translations.personalizationSettings!.noProductsFoundLabel}
                            loading={isSearchingProductsLoading}
                            filterOptions={(options) => options}
                            isOptionEqualToValue={(option) => option.id === productId}
                            options={searchTerm
                                ? computeCrossSellProductCardOptions(searchProducts, productLookupResults, null)
                                : computeCrossSellProductCardOptions(defaultSearchProducts, productLookupResults, crossSellProductRules)}
                            renderOption={(renderProps, field) => {
                                const props = renderProps as React.HTMLAttributes<HTMLDivElement>;
                                return (
                                    <Box component='li' {...props} key={field.id}>
                                        <ImageMediaContainer>
                                            <Box>
                                                <CardMedia
                                                    src={(field as typeof field & { imageUrl?: string }).imageUrl || Noimage.src}
                                                    alt={field.label}
                                                />
                                            </Box>
                                            <Box>
                                                <Typography>{field.label}</Typography>
                                                <Typography>{translations.personalizationSettings!.crossSellRulesProductRulesDialogProductIdLabel} {field.id}</Typography>
                                            </Box>

                                        </ImageMediaContainer>
                                    </Box>
                                );
                            }
                            }
                            onChange={(_, value) => {
                                const selectedId = (value as { id: string; label: string })?.id;
                                const activeProducts = searchTerm ? searchProducts : defaultSearchProducts;
                                const matchedProduct = selectedId ? activeProducts?.resultsById[selectedId] : undefined;
                                setSearchTerm('');
                                if (!matchedProduct) {
                                    // Fallback to ID an don't call any additional APIS
                                    if (selectedId) {
                                        onProductChange(selectedId);
                                        return;
                                    }
                                    onProductChange('');
                                    return;
                                };
                                onProductChange(matchedProduct.sku ?? matchedProduct.uid);
                                appDispatch(addToProductLookupResultsAction({
                                    id: matchedProduct.uid,
                                    sku: matchedProduct.sku,
                                    name: matchedProduct.name,
                                    imageLink: matchedProduct.imageUrl,
                                    isExcluded: false,
                                    isInactive: false
                                }));
                                appDispatch(getPersonalizationSettingsProductDetailsAction([matchedProduct.sku]));
                            }}
                            slotProps={{
                                popper: {
                                    sx: {
                                        width: '400px',
                                        minWidth: '350px'
                                    },
                                    placement: 'bottom-start'
                                }
                            }}
                            value={searchTerm
                                ? { label: searchTerm, id: searchTerm }
                                : product
                                    ? { label: product?.name ?? '', id: product?.sku ?? '' }
                                    : null
                            }
                            onBlur={() => {
                                setSearchTerm('');
                            }}
                            sx={{ width: '100%' }}
                            onInputChange={(event, newValue, reason) => {
                                if (reason !== 'input') return;
                                debouncedOnInputChange(event, newValue);
                            }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    fullWidth
                                    size='small'
                                    value={searchTerm}
                                    variant='outlined'
                                    name='seed-product-selector'
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder={translations.personalizationSettings!.formSeedProductSearchBoxPlaceholder}
                                />
                            )}
                        />
                        {product?.siblingIds && product.siblingIds.length > 0 ?
                            <SiblingsButton
                                variant="text"
                                onClick={(event) => {
                                    setAnchorEl(event.currentTarget);
                                    appDispatch(getSiblingProductDetailsAction(product.siblingIds));
                                }}
                            >
                                {translations.personalizationSettings!.addSiblingButtonLabel}
                            </SiblingsButton>
                            : <Box />
                        }
                        <Popover
                            open={Boolean(anchorEl)}
                            anchorEl={anchorEl}
                            onClose={() => setAnchorEl(null)}
                            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                        >
                            <SiblingPopup
                                addedProducts={addedProducts}
                                product={product}
                                onProductAdd={onProductAdd}
                                onProductRemove={(index: number) => onProductDelete(index)} />
                        </Popover>
                    </Card>
                </Container>
            </Box>
        );
    };

export default ProductCard;
