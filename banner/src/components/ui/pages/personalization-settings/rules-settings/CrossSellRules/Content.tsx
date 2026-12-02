import ProductRulesPageContent from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/ProductRules/PageContent';
import CategoryRulesPageContent from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/CategoryRules/PageContent';
import BoostedBrandRulesPageContent from '@/components/ui/pages/personalization-settings/rules-settings/CrossSellRules/BoostedBrandRules/PageContent';

const CrossSellRulesContent: React.FC<{}> = () => {
    return (
        <>
            <CategoryRulesPageContent />
            <BoostedBrandRulesPageContent />
            <ProductRulesPageContent />
        </>
    );
};

export default CrossSellRulesContent;
