import React, { useRef } from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import { BrandRule } from '@/models/PersonalizationSettingsBrandRules';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import BrandList from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/BrandList';
import { FormData } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/BoostedBrandRulesForm';
import { TabContainer, BrandListContainer } from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/styles/BoostedBrandSelector.style';

const BoostedBrandSelector: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const containerListRef = useRef<HTMLDivElement>(null);
    const { values, errors, setFieldValue } = useFormikContext<FormData>();

    return (
        <>
            <TabContainer>
                <Tabs value={0}>
                    <Tab label={translations.personalizationSettings!.crossSellRulesBrandDialogFeaturedProductsTabTitle} />
                </Tabs>
                <Button
                    variant="contained"
                    disabled={values.boosted.some(brand => brand.id.trim().length === 0)}
                    onClick={() => {
                        setFieldValue('boosted', [...values.boosted, { id: '', min: 1, max: 1 }]);
                        containerListRef.current?.scrollTo({ left: containerListRef.current.scrollWidth, behavior: 'smooth' });
                    }}>
                    {translations.personalizationSettings!.brandSelectorDialogAddNewButtonLabel}
                </Button>
            </TabContainer>

            <BrandListContainer ref={containerListRef}>
                <TabPanel value={0} index={0}>
                    <BrandList
                        brands={values.boosted}
                        setBrands={async (updatedOrder: BrandRule['boosted']) => {
                            await setFieldValue('boosted', updatedOrder);
                        }}
                        error={values.boosted.length > 0 && !!errors.boosted}
                    />
                </TabPanel>
            </BrandListContainer>
        </>
    );
};

export default BoostedBrandSelector;
