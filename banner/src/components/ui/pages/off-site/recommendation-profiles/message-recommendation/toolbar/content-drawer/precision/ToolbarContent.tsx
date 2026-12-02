import React, { useRef } from 'react';
import { useFormikContext } from 'formik';
import { useAppDispatch, useTranslation } from '@/store';
import Box from '@/components/ui/common/elements/layout/Box';
import useResizeWindowSize from '@/hooks/useResizeWindowSize';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { getRecommendedProductsAction } from '@/store/email-recommendation-products/action';
import { getPrecisionMarks } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/helpers';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import FunnelSlider from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/precision/FunnelSlider';
import { Container, DescriptionTitle, DescriptionText, DescriptionWrapper } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/precision/styles/ToolbarContent.style';

const ToolbarContent: React.FC<{}> = () => {
    const { values, setFieldValue } = useFormikContext<FormData>();
    const { translations } = useTranslation();
    const appDispatch = useAppDispatch();
    const containerRef = useRef<HTMLDivElement>(null);
    const { containerSize } = useResizeWindowSize(containerRef);
    const marks = getPrecisionMarks(translations, values.recType);

    const handlePrecisionChange = (value: number) => {
        setFieldValue('precision', marks.find(m => m.value === value)?.apiValue);
    };

    const refreshPreview = () => {
        appDispatch(getRecommendedProductsAction({ ...values }));
    };

    const selectedMark = marks.find((mark) => mark.apiValue === values.precision);

    return (
        <Container ref={containerRef}>
            <Box>
                <Typography>
                    {translations.marketingAutomation!.formPrecisionTabSliderLowLabel}
                </Typography>
                <Typography>
                    {translations.marketingAutomation!.formPrecisionTabSliderHighLabel}
                </Typography>
            </Box>
            <Box>
                <FunnelSlider
                    min={0}
                    max={100}
                    initialValue={selectedMark?.value ?? marks[0].value}
                    width={containerSize.width > 0 ? containerSize.width - 100 : 300}
                    height={40}
                    widerEndWidth={5}
                    narrowerEndWidth={30}
                    marks={marks}
                    onChangeCommitted={refreshPreview}
                    onChange={handlePrecisionChange}
                />
            </Box>
            <DescriptionWrapper>
                <DescriptionTitle>
                    {translations.marketingAutomation!['formPrecisionTabSliderLabel__' + selectedMark?.name]}
                </DescriptionTitle>
                <DescriptionText>
                    {translations.marketingAutomation!['formPrecisionTabSliderLabelDescription__' + selectedMark?.name]}
                </DescriptionText>
            </DescriptionWrapper>
        </Container>
    );
};

export default ToolbarContent;
