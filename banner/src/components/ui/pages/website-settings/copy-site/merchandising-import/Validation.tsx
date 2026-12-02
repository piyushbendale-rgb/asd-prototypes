import React, { useEffect, useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ProcessedError } from '@/store/responseHandling/action';
import ErrorBanner from '@/components/ui/HOC/error-banner/Index';
import { validateSourceSiteForCopyAction } from '@/store/copy-site/action';
import Typography from '@/components/ui/common/elements/layout/Typography';
import ScrollToPosition from '@/components/ui/common/scroll-to-position/Index';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { ImportMerchOrPersonalizationDataRequestSchema } from '@/dto/import-merch-data';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { Container, TitleBox, Wrapper, Card, TitleCard } from '@/components/ui/pages/website-settings/copy-site/merchandising-import/style/Validation.style';

const Validation: React.FC<
    {
        values: ImportMerchOrPersonalizationDataRequestSchema
    }
> = (
    {
        values
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const [dialogErrors, setDialogErrors] = useState([] as Array<string>);
        const { isCopySiteValidationLoading } = useAppSelector((state: RootState) => state.copySiteState);

        const handleValidation = async () => {
            try {
                setDialogErrors([]);
                await appDispatch(validateSourceSiteForCopyAction({
                    siteId: values.searchspringSiteId,
                    migration: true,
                }));

            } catch (error) {
                const { errorStringSet } = error as ProcessedError;
                setDialogErrors(errorStringSet);
            }
        };

        useEffect(() => {
            if (values.searchspringSiteId !== '') handleValidation();
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [appDispatch, values.searchspringSiteId]);

        return (
            <Container>
                <ScrollToPosition shouldTrigger={dialogErrors.length > 0} />
                {dialogErrors.length !== 0 && <ErrorBanner messages={dialogErrors} />}
                <TitleBox>
                    <Typography>{translations.copySite!.validationTitle}</Typography>
                    <Typography>{translations.copySite!.validationSubTitle}</Typography>
                </TitleBox>
                <Wrapper>
                    <Card>
                        <Box>
                            {isCopySiteValidationLoading
                                ? <Box sx={{
                                    '&&& > span': {
                                        width: '16px !important',
                                        height: '16px !important'
                                    }
                                }}><CircularProgress /></Box>
                                : dialogErrors.length > 0
                                    ? <Icons.ReportProblemOutlined color='error' />
                                    : <Icons.CheckCircleOutlined fontSize='small' color='success' />
                            }
                            <TitleCard>
                                {isCopySiteValidationLoading
                                    ? translations.copySite!.copySiteValidatingwebsiteLoadingText
                                    : dialogErrors.length > 0
                                        ? translations.copySite!.copySiteValidatingwebsiteErrorText
                                        : translations.copySite!.copySiteValidatingwebsiteSuccessText}</TitleCard>
                        </Box>
                    </Card>
                </Wrapper>
            </Container>
        );
    };

export default Validation;
