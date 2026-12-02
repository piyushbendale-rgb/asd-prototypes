import { useAppSelector } from '@/store';
import { useFormikContext } from 'formik';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import SeedProduct from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/menubar/SeedProduct';
import BrandSelector from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/menubar/BrandSelector';
import ProductSelector from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/menubar/ProductSelector';
import CategorySelector from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/menubar/CategorySelector';

const Menubar: React.FC<{}> = () => {
    const { recTypes } = useAppSelector((state) => state.emailRecommendationProfilesState);
    const { values } = useFormikContext<FormData>();

    return (
        <>
            {
                values.recType !== recTypes.HAND_PICKED
                && values.recType !== recTypes.SESSION
                && values.recType !== recTypes.PERSONAL
                && values.recType !== recTypes.RECENTLY_VIEWED
                && values.trendingType !== 'site'
                &&
                <>
                    {values.trendingType === 'brand' && <BrandSelector />}
                    {values.trendingType === 'category' && <CategorySelector />}
                    {values.recType !== recTypes.CUSTOM && !['site', 'brand', 'category'].includes(values.trendingType || '') && <ProductSelector />}
                    {values.recType !== recTypes.CUSTOM && !['site', 'brand', 'category'].includes(values.trendingType || '') && <SeedProduct />}
                </>
            }
        </>
    );
};

export default Menubar;
