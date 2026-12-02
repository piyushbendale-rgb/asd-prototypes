import theme from '@/components/theme';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setActiveSectionAction } from '@/store/bundle-recommendation-editor/action';
import { resetSelectedProductAction } from '@/store/bundle-recommendation-products/action';
import { PersonalizationEditorSettingsTypes } from '@/enums/personalization-editor-navigation-types';
import { RecommendationHeader } from '@/components/ui/pages/on-site/bundle-profiles/products/styles/Header.style';

const Header: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { selectedProduct } = useAppSelector((state: RootState) => state.bundleRecommendationProductsState);

    return (
        <RecommendationHeader>
            {
                selectedProduct
                && <Button
                    variant='text'
                    onClick={() => {
                        appDispatch(resetSelectedProductAction());
                        appDispatch(setActiveSectionAction(PersonalizationEditorSettingsTypes.DETAILS));
                    }}
                    startIcon={<Icons.ArrowBack />}
                    sx={{ color: theme.palette.athos.custom03 }}
                >
                    {translations.bundleProfiles!.formBackToProfilePlacementAndTypeLabel}
                </Button>
            }
        </RecommendationHeader>
    );
};

export default Header;
