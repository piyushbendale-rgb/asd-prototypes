import { Feed } from '@/models/Feeds';
import theme from '@/components/theme';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { ShopifyFormatConfig } from '@/models/ShopifyFormatConfig';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { FormikHelpers, FormikErrors, FormikValues, FormikTouched, ErrorMessage } from 'formik';
import { HelperText, FieldBox, InputLabel, Title } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/MetaFieldForm.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: ShopifyFormatConfig & {
        customMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        customVariantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>
    }
};

type MetaFieldName =
    | 'customMetaFieldNamespaceWhitelistArr'
    | 'customVariantMetaFieldNamespaceWhitelistArr';

const MetaFieldForm: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        setErrors: FormikHelpers<FormData>['setErrors'],
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'],
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        values: FormikValues;
        fieldName: MetaFieldName;
    }
> = (
    {
        setFieldValue,
        values,
        errors,
        touched,
        fieldName
    }
) => {

        const { translations } = useTranslation();
        const onChangeHandler = (index: number, key: string, namespace: string) => {
            const newItems = [...values['formatConfig'][fieldName]];
            newItems[index] = { key, namespace };
            setFieldValue(`formatConfig.${fieldName}`, newItems);
        };

        const onRemoveFilter = (index: number) =>
            setFieldValue(`formatConfig.${fieldName}`, values['formatConfig'][fieldName]
                ?.filter((_: any, i: number) => i !== index));

        return (
            <FieldBox>
                <Title>
                    {translations.shopify!.customMetafieldFieldLabel}
                    <Tooltip
                        placement='right'
                        title={translations.shopify!.customMetaFieldTooltip}
                    >
                        <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                    </Tooltip>
                </Title>

                <Box sx={{ width: '100%' }}>
                    <Box>
                        {
                            (values['formatConfig'][fieldName] as Array<{ key: string, namespace: string }>)
                                ?.map(({ key, namespace }, index) => {

                                    const fieldErrors = errors.formatConfig?.[fieldName] as FormikErrors<{ key: string; namespace: string }[]>;
                                    const fieldTouched = touched.formatConfig?.[fieldName] as FormikTouched<{ key: string; namespace: string }[]>;

                                    return (
                                        <Box key={index} sx={{ display: 'flex', gap: 2, mt: 1 }}>
                                            <Box sx={{ width: '387px' }}>
                                                <InputLabel>
                                                    {translations.shopify!.metaFieldNamespaceLabel}
                                                </InputLabel>
                                                <TextField
                                                    fullWidth
                                                    size='small'
                                                    value={namespace}
                                                    variant='outlined'
                                                    id={`${fieldName}[${index}].namespace`}
                                                    name={`${fieldName}[${index}].namespace`}
                                                    sx={{
                                                        '& .MuiInputBase-root': {
                                                            backgroundColor: theme.palette.primary.contrastText
                                                        }
                                                    }}
                                                    onChange={(event) => onChangeHandler(index, key, event.target.value)}
                                                    placeholder={translations.shopify!.metaFieldNamespacePlaceholder}
                                                    error={fieldTouched?.[index]?.namespace && Boolean(fieldErrors?.[index]?.namespace ?? false)}
                                                    helperText={<ErrorMessage name={`formatConfig.${fieldName}[${index}].namespace`} />}

                                                />
                                                <HelperText>{translations.shopify!.metaFieldNamespaceHelperText}</HelperText>
                                            </Box>
                                            <Box sx={{ width: '387px' }}>
                                                <InputLabel>
                                                    {translations.shopify!.metaFieldKeyLabel}
                                                </InputLabel>
                                                <Box sx={{ display: 'flex' }}>
                                                    <TextField
                                                        fullWidth
                                                        value={key}
                                                        size='small'
                                                        variant='outlined'
                                                        id={`${fieldName}[${index}].key`}
                                                        name={`${fieldName}[${index}].key`}
                                                        sx={{
                                                            '& .MuiInputBase-root': {
                                                                backgroundColor: '#FFFFFF'
                                                            }
                                                        }}
                                                        onChange={(event) => onChangeHandler(index, event.target.value, namespace)}
                                                        placeholder={translations.shopify!.metaFieldKeyPlaceholder}
                                                        error={fieldTouched?.[index]?.key && Boolean(fieldErrors?.[index]?.key ?? false)}
                                                        helperText={<ErrorMessage name={`formatConfig.${fieldName}[${index}].key`} />}
                                                    />

                                                    <IconButton
                                                        tooltip={'Remove'}
                                                        icon='RemoveCircleOutline'
                                                        onClick={() => onRemoveFilter(index)}
                                                    />
                                                </Box>
                                            </Box>
                                        </Box>
                                    );
                                })
                        }
                    </Box>
                    <Box mt={2}>
                        <Button
                            variant='outlined'
                            startIcon={<Icons.Add />}
                            data-automationtestid='addbutton'
                            onClick={() => setFieldValue(`formatConfig.${fieldName}`, [
                                ...values['formatConfig'][fieldName], { key: '', namespace: '' }
                            ])}
                        >
                            {translations.shopify!.metaFieldAddLabel}
                        </Button>
                    </Box>
                </Box>
            </FieldBox >
        );
    };

export default MetaFieldForm;
