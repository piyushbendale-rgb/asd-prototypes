import React, { useRef } from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import { CategoryRule } from '@/models/PersonalizationSettingsCategoryRules';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import { FormData } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/CategoryRulesForm';
import BoostedCategoryList from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/BoostedCategoryList';
import BlockedCategoryList from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/BlockedCategoryList';
import { CategoryListContainer, TabContainer } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/styles/CategorySelector.style';

const CategorySelector: React.FC<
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
        const containerListRef = useRef<HTMLDivElement>(null);
        const { values, errors, setFieldValue } = useFormikContext<FormData>();

        return (
            <>
                <TabContainer>
                    <Tabs
                        value={activeTabIndex}
                        onChange={handleTabChange}
                    >
                        <Tab label={translations.personalizationSettings!.crossSellRulesCategoryDialogFeaturedProductsTabTitle} />
                        <Tab label={translations.personalizationSettings!.crossSellRulesCategoryDialogBlockedProductsTabTitle} />
                    </Tabs>
                    <Button
                        variant="contained"
                        disabled={activeTabIndex === 0 ? values.boosted.some(category => category.id?.trim().length === 0) :
                            values.blocked.some(category => category.trim().length === 0)
                        }
                        onClick={() => {
                            if (activeTabIndex === 0) {
                                setFieldValue('boosted', [...values.boosted, { id: '', min: 1, max: 1 }]);
                            }
                            if (activeTabIndex === 1) {
                                setFieldValue('blocked', [...values.blocked, '']);
                            }
                            containerListRef.current?.scrollTo({ left: containerListRef.current.scrollWidth, behavior: 'smooth' });
                        }}>
                        {translations.personalizationSettings!.crossSellRulesCategoryDialogAddNewButtonLabel}
                    </Button>
                </TabContainer >

                <CategoryListContainer ref={containerListRef}>
                    <TabPanel value={activeTabIndex} index={0}>
                        <BoostedCategoryList
                            categories={values.boosted}
                            setCategories={async (updatedOrder: CategoryRule['boosted']) => {
                                await setFieldValue('boosted', updatedOrder);
                            }}
                            error={values.boosted.length > 0 && !!errors.boosted}
                        />
                    </TabPanel>
                    <TabPanel value={activeTabIndex} index={1}>
                        <BlockedCategoryList
                            categories={values.blocked}
                            setCategories={async (updatedOrder: CategoryRule['blocked']) => {
                                await setFieldValue('blocked', updatedOrder);
                            }}
                            error={values.blocked.length > 0 && !!errors.blocked}
                        />
                    </TabPanel>
                </CategoryListContainer>
            </>
        );
    };

export default CategorySelector;
