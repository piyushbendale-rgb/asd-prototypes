import { FormEvent } from 'react';
import { FormikValues } from 'formik';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, ReplaceConnectionButton } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/app-installation/styles/ConnectionExists.style';

const ConnectionExists: React.FC<
    {
        values: FormikValues
        isSubmitting: boolean
        newStoreBaseUrl: string
        handleSubmit: (_e?: FormEvent<HTMLFormElement>) => void
    }
> = (
    {
        values,
        isSubmitting,
        handleSubmit,
        newStoreBaseUrl,
    }
) => {
        const { translations } = useTranslation();

        return (
            <Container>
                <Icons.WarningAmberOutlined />
                <Typography>{translations.adobeCommerce!.appInstallationConnectionExistTitle}</Typography>
                <Typography>
                    {
                        translations.adobeCommerce!.appInstallationConnectionExistSubtitle
                            .replace('__sourceWebsite__', values.feed.username)
                            .replace('__targetWebsite__', newStoreBaseUrl)
                    }
                </Typography>
                <Box>
                    <Button
                        onClick={() => window.location.href = '/data-connectors/data-sources'}
                        variant='outlined'>
                        {translations.adobeCommerce!.appInstallationConnectionExistSkipButtonLabel}
                    </Button>
                    <ReplaceConnectionButton
                        variant='outlined'
                        isSaving={isSubmitting}
                        onClick={() => handleSubmit()}
                    >
                        {translations.adobeCommerce!.appInstallationConnectionExistReplaceButtonLabel}
                    </ReplaceConnectionButton>
                </Box>
            </Container>
        );
    };

export default ConnectionExists;
