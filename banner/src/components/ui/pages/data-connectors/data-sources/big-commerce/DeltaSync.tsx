import { Feed } from '@/models/Feeds';
import Box from '@/components/ui/common/elements/layout/Box';
import { FeedDeltaOptions } from '@/models/FeedDeltaOptions';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import { BigCommerceFormatConfig } from '@/models/BigCommerceFormatConfig';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import { SubSectionSwatch, TitleBox, Title, SubSection, InputLabel, FieldBox, FieldBoxLabel } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/styles/DeltaSync.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: BigCommerceFormatConfig & {
        metaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>
    } & Omit<FeedDeltaOptions, 'id'>
} & { newUsername?: string, newPassword?: string };

const DeltaSync: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        values: FormikValues
    }
> = (
    {
        setFieldValue,
        errors,
        touched,
        values
    }
) => {

        const { translations } = useTranslation();
        const { deltaScheduleInfo } = useAppSelector((state: RootState) => state.feedDeltaOptionsState);

        return (

            <SubSection shadow={true}>
                <SubSectionSwatch>
                    <TitleBox>
                        <Title>
                            {translations.bigCommerce!.deltaSyncLabel}
                        </Title>
                    </TitleBox>
                </SubSectionSwatch>

                <SubSection
                    shadow={true}
                    checked={values.formatConfig.downloadCollectionChanges}
                    sx={{ m: '8px 6px' }}
                >
                    <FieldBox>
                        <Checkbox
                            id='formatConfig.downloadCollectionChanges'
                            name='formatConfig.downloadCollectionChanges'
                            checked={values.formatConfig.downloadCollectionChanges}
                            onChange={(e) => setFieldValue('formatConfig.downloadCollectionChanges', e.target.checked)}
                        />
                        <FieldBoxLabel>{translations.bigCommerce!.downloadCollectionChanges}</FieldBoxLabel>
                    </FieldBox>
                </SubSection>

                <SubSection sx={{ m: '8px 6px' }}>
                    <FieldBox sx={{ gap: '16px' }}>
                        <Box sx={{ width: '387px' }}>
                            <InputLabel>
                                {translations.bigCommerce!.fullReloadInterval}
                            </InputLabel>

                            <StandardSelect
                                fullWidth
                                size='small'
                                displayEmpty
                                variant='outlined'
                                sx={{ mb: '25px' }}
                                name='fullReloadInterval'
                                value={values.formatConfig.fullReloadInterval}
                                error={touched.formatConfig?.fullReloadInterval && Boolean(errors.formatConfig?.fullReloadInterval ?? false)}
                                onChange={(event: any) => setFieldValue('formatConfig.fullReloadInterval', event.target.value)}
                            >
                                {deltaScheduleInfo.map((option, index: number) => (
                                    <MenuItem key={index} value={option.value}>
                                        {translations.bigCommerce?.[`deltaSyncIntervalOptions-${option.value}`] || option.value}
                                    </MenuItem>
                                ))}
                            </StandardSelect>
                        </Box>

                        <Box sx={{ width: '387px' }}>
                            <InputLabel>
                                {translations.bigCommerce!.thresholdInterval}
                            </InputLabel>

                            <TextField
                                fullWidth
                                type='number'
                                size='small'
                                id='formatConfig.thresholdInterval'
                                name='formatConfig.thresholdInterval'
                                variant='outlined'
                                value={values.formatConfig.thresholdInterval}
                                onChange={(event) => setFieldValue('formatConfig.thresholdInterval', event.target.value)}
                                error={(errors.formatConfig?.thresholdInterval && touched.formatConfig?.thresholdInterval) || false}
                                helperText={<ErrorMessage name='formatConfig.thresholdInterval' />}
                            />
                        </Box>
                    </FieldBox>
                </SubSection>
            </SubSection>
        );
    };

export default DeltaSync;
