import { FormEvent } from 'react';
import { FormikValues } from 'formik';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container, ReplaceConnectionButton } from '@/components/ui/pages/data-connectors/data-sources/shopify/app-installation/styles/ConnectionExists.style';

const ConnectionExists: React.FC<
    {
        shop: string
        values: FormikValues
        isSubmitting: boolean
        handleSubmit: (_e?: FormEvent<HTMLFormElement>) => void
    }
> = (
    {
        shop,
        values,
        isSubmitting,
        handleSubmit,
    }
) => {
        const { translations } = useTranslation();

        return (
            <Container>
                <Icons.WarningAmberOutlined />
                <Typography>{translations.shopify!.appInstallationConnectionExistTitle}</Typography>
                <Typography>
                    {
                        translations.shopify!.appInstallationConnectionExistSubtitle
                            .replace('__sourceWebsite__', values.feed.username)
                            .replace('__targetWebsite__', shop)
                    }
                </Typography>
                <Box>
                    <Button
                        onClick={() => window.location.href = '/data-connectors/data-sources'}
                        variant='outlined'>
                        {translations.shopify!.appInstallationConnectionExistSkipButtonLabel}
                    </Button>
                    <ReplaceConnectionButton
                        variant='outlined'
                        isSaving={isSubmitting}
                        onClick={() => handleSubmit()}
                    >
                        {translations.shopify!.appInstallationConnectionExistReplaceButtonLabel}
                    </ReplaceConnectionButton>
                </Box>
            </Container>
        );
    };

export default ConnectionExists;
