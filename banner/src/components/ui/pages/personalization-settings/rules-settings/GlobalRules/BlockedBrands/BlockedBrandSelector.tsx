import React, { useRef } from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import BrandList from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/BrandList';
import { FormData } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/BlockedBrandsForm';
import { BrandListContainer } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/styles/BlockedBrandSelector.style';

const BlockedBrandSelector: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const containerListRef = useRef<HTMLDivElement>(null);
    const { values, errors, setFieldValue } = useFormikContext<FormData>();

    return (
        <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
                <Tabs value={0}>
                    <Tab label={translations.personalizationSettings!.brandSelectorDialogBlockedProductsTabTitle} />
                </Tabs>
                <Button
                    variant="contained"
                    disabled={values.blocked.some(brand => brand.trim().length === 0)}
                    onClick={() => {
                        setFieldValue('blocked', [...values.blocked, '']);
                        containerListRef.current?.scrollTo({ left: containerListRef.current.scrollWidth, behavior: 'smooth' });
                    }}>
                    {translations.personalizationSettings!.brandSelectorDialogAddNewButtonLabel}
                </Button>
            </Box>

            <BrandListContainer ref={containerListRef}>
                <TabPanel value={0} index={0}>
                    <BrandList
                        brands={values.blocked}
                        setBrands={async (updatedOrder: string[]) => {
                            await setFieldValue('blocked', updatedOrder);
                        }}
                        error={values.blocked.length > 0 && !!errors.blocked}
                    />
                </TabPanel>
            </BrandListContainer>
        </>
    );
};

export default BlockedBrandSelector;
