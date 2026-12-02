import ExcludedRules from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ExcludedRules/PageContent';
import InactiveRules from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/InactiveRules/PageContent';
import BlockedBrands from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BlockedBrands/PageContent';
import BoostedProducts from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/BoostedProducts/PageContent';
import ContextualGroups from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/ContextualGroups/PageContent';

const GlobalRulesContent: React.FC<{}> = () => {
    return (
        <>
            <BoostedProducts />
            <ContextualGroups />
            <ExcludedRules />
            <InactiveRules />
            <BlockedBrands />
        </>
    );
};

export default GlobalRulesContent;
