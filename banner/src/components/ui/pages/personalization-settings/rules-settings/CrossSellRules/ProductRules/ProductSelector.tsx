import React, { useRef } from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import ProductList from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/ProductList';
import { FormData } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/ProductRulesForm';
import { ProductListContainer, TabContainer } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/styles/ProductSelector.style';

const ProductSelector: React.FC<
    {
        activeTabIndex: number,
        handleTabChange: (_event: React.SyntheticEvent, _newValue: number) => void
    }
> = (
    {
        activeTabIndex,
        handleTabChange
    }
) => {
        const { translations } = useTranslation();
        const boostedProductListRef = useRef<HTMLDivElement>(null);
        const { values, errors, setFieldValue } = useFormikContext<FormData>();

        return (
            <>
                <TabContainer>
                    <Tabs
                        value={activeTabIndex}
                        onChange={handleTabChange}
                    >
                        <Tab label={translations.personalizationSettings!.crossSellRulesProductRulesPinnedProductsLabel} />
                        <Tab label={translations.personalizationSettings!.crossSellRulesProductRulesBlockedProductsLabel} />
                    </Tabs>
                    <Button
                        variant="contained"
                        disabled={activeTabIndex === 0 ? values.boosted.some(product => product.trim().length === 0) :
                            values.blocked.some(product => product.trim().length === 0)
                        }
                        onClick={() => {
                            if (activeTabIndex === 0) {
                                setFieldValue('boosted', [...values.boosted, '']);
                            }
                            if (activeTabIndex === 1) {
                                setFieldValue('blocked', [...values.blocked, '']);
                            }
                            boostedProductListRef.current?.scrollTo({ left: boostedProductListRef.current.scrollWidth, behavior: 'smooth' });
                        }}>
                        {translations.personalizationSettings!.crossSellRulesBrandDialogAddNewButtonLabel}
                    </Button>
                </TabContainer>
                <ProductListContainer ref={boostedProductListRef}>
                    <TabPanel value={activeTabIndex} index={0}>
                        <ProductList
                            products={values.boosted}
                            setProducts={async (updatedOrder: string[]) => {
                                await setFieldValue('boosted', updatedOrder);
                            }}
                            error={values.boosted.length > 0 && !!errors.boosted}
                            isDraggable
                        />
                    </TabPanel>
                    <TabPanel value={activeTabIndex} index={1}>
                        <ProductList
                            products={values.blocked}
                            setProducts={async (updatedOrder: string[]) => {
                                await setFieldValue('blocked', updatedOrder);
                            }}
                            error={values.blocked.length > 0 && !!errors.blocked}
                            isDraggable={false}
                        />
                    </TabPanel>
                </ProductListContainer>
            </>
        );
    };

export default ProductSelector;
