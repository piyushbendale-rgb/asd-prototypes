import theme from '@/components/theme';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { setActiveSectionAction } from '@/store/email-recommendation-editor/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { resetSelectedProductAction } from '@/store/email-recommendation-products/action';
import { PersonalizationEditorSettingsTypes } from '@/enums/personalization-editor-navigation-types';
import { RecommendationHeader } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/styles/Header.style';

const Header: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { selectedProduct } = useAppSelector((state: RootState) => state.emailRecommendationProductsState);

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
                    {translations.marketingAutomation!.formBackToProfilePlacementAndTypeLabel}
                </Button>
            }
        </RecommendationHeader>
    );
};

export default Header;
