import { PinType } from '@/enums/pinning';
import { useFormikContext } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import PlaceholderCard from '@/assets/images/placeholder-card.png';
import { RootState, useTranslation, useAppSelector } from '@/store';
import { ProductCard } from '@/components/ui/common/product-card/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { handlePinAction } from '@/store/email-recommendation-profiles/pin-action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { ButtonContainer, ProductLabel, ProductWrapper, SkeletonWrapper, SkeletonBar } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/product-list/styles/ProductPlaceholder.style';

const ProductPlaceholder: React.FC<
    {
        index: number;
        children?: React.ReactNode;
    }
> = (
    {
        index,
        children
    }
) => {

        const { translations } = useTranslation();
        const { values, setFieldValue } = useFormikContext<FormData>();
        const { recTypes } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);

        return (
            <ProductWrapper
                dimmed={
                    Boolean(
                        values?.presets?.limit
                        && index + 1 > values.presets.limit
                    )
                }
                draggable={true}
                onDrop={(e: React.DragEvent) => {
                    e.preventDefault();
                    const draggedData = e.dataTransfer.getData('application/json');
                    setFieldValue(
                        'pinningRules',
                        handlePinAction(PinType.PIN_BY_DRAG, values.pinningRules, JSON.parse(draggedData), index, values.recType === recTypes.HAND_PICKED)
                    );
                }}
                onDragEnter={(e: React.DragEvent) => e.preventDefault()}
                onDragOver={(e: React.DragEvent) => e.preventDefault()}
            >
                <ProductCard
                    title={translations.marketingAutomation!.productPlaceholder}
                    media={{
                        title: '',
                        image: PlaceholderCard.src,
                    }}
                    productItems={[]}
                    action={
                        <Box>

                            <ProductLabel>
                                {index + 1}
                            </ProductLabel>
                        </Box>
                    }
                />
                <SkeletonWrapper>
                    <SkeletonBar>{children}</SkeletonBar>
                </SkeletonWrapper>
                <ButtonContainer>
                    <Button
                        size='small'
                        variant='text'
                        onClick={() => { }}
                    >
                        {translations.marketingAutomation!.viewDetailsButtonLabel}
                    </Button>
                </ButtonContainer>
            </ProductWrapper>
        );
    };

export default ProductPlaceholder;
