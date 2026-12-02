import React from 'react';
import { useAppDispatch } from '@/store';
import { DragEndEvent } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import Box from '@/components/ui/common/elements/layout/Box';
import DragAndDrop from '@/components/ui/common/drag-and-drop/Index';
import { getPersonalizationSettingsProductDetailsAction } from '@/store/boost-admin/action';
import AddNewCard from '@/components/ui/pages/personalization-settings/rules-settings/AddNewCard';
import ProductCard from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/ProductCard';

const ProductList: React.FC<
    {
        products: string[];
        setProducts: (_products: string[]) => void;
        error: boolean;
        isDraggable: boolean;
    }
> = (
    {
        products,
        setProducts,
        error,
        isDraggable
    }
) => {
        const appDispatch = useAppDispatch();
        const handleReorder = (event: DragEndEvent) => {
            const { active, over } = event;
            if (!over || active.id === over.id) return;
            const activeIndex = Number(active.id);
            const overIndex = Number(over.id);
            const updatedOrder = arrayMove(products, activeIndex, overIndex);
            setProducts(updatedOrder);
        };

        const handleProductChange = (index: number, productId: string) => {
            const newProducts = [...products];
            newProducts[index] = productId;
            appDispatch(getPersonalizationSettingsProductDetailsAction([productId]));
            setProducts(newProducts);
        };

        const handleAddNewProduct = (productId = '') => {
            setProducts([...products, productId]);
        };

        const handleProductDelete = (index: number) => {
            const newProducts = [...products];
            newProducts.splice(index, 1);
            setProducts(newProducts);
        };

        return (
            <Box sx={{ display: 'flex', gap: '16px' }}>
                <DragAndDrop
                    items={products.map((_, index) => ({ id: index.toString() }))}
                    onDragEnd={handleReorder}
                    layout="grid"
                >
                    {products.map((product, index) => (
                        <ProductCard
                            isDraggable={isDraggable}
                            addedProducts={products}
                            key={index}
                            productId={product}
                            sortableId={index.toString()}
                            onProductChange={(productId: string) => handleProductChange(index, productId)}
                            onProductAdd={(productId: string) => handleAddNewProduct(productId)}
                            onProductDelete={(indexParam?: number) => handleProductDelete(indexParam ?? index)}
                        />
                    ))}
                </DragAndDrop>
                <AddNewCard error={error} onAddNew={() => handleAddNewProduct('')} />
            </Box>
        );
    };

export default ProductList;
