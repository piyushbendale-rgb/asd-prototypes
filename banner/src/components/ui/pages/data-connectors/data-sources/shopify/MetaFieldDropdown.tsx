import { Feed } from '@/models/Feeds';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { MetaFieldOption } from '@/models/MetaFieldDefinitions';
import { ShopifyFormatConfig } from '@/models/ShopifyFormatConfig';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { FormikHelpers, FormikErrors, FormikValues, FormikTouched, ErrorMessage } from 'formik';
import { HelperText, FieldBox, InputLabel, AutoCompleteWithChip, Chip } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/MetaFieldForm.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: ShopifyFormatConfig & {
        metaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>
    }
};

type MetaFieldName =
    | 'metaFieldNamespaceWhitelistArr'
    | 'variantMetaFieldNamespaceWhitelistArr';

const MetaFieldDropdown: React.FC<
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
        fieldName,
        setFieldTouched
    }
) => {

        const { translations } = useTranslation();
        const { metaFieldOptions, variantMetaFieldOption } = useAppSelector((state: RootState) => state.shopifyEtlState);
        const options = fieldName === 'metaFieldNamespaceWhitelistArr' ? metaFieldOptions : variantMetaFieldOption;
        const optionMap = new Map(options.map(option => [option.id, option]));

        const selectedOptions: MetaFieldOption[] =
            (values.formatConfig[fieldName] as Array<{ namespace?: string; key?: string }>)
                .filter(item => item?.namespace && item?.key)
                .map(item => {
                    const id = `${item.namespace}.${item.key}`;
                    return optionMap.get(id);
                })
                .filter((option): option is MetaFieldOption => Boolean(option));

        return (
            <FieldBox>
                <Box sx={{ width: '100%' }}>
                    <InputLabel> {translations.shopify!.metaFieldDropdownLabel} </InputLabel>
                    <AutoCompleteWithChip
                        multiple
                        size='small'
                        disableCloseOnSelect
                        options={options}
                        value={selectedOptions}
                        isOptionEqualToValue={(option, value) => option.id === value.id}
                        onChange={async (_event, newValue) => {
                            const value = (newValue as MetaFieldOption[]).map(option => {
                                const [namespace, ...rest] = option.id.split('.');
                                return {
                                    namespace,
                                    key: rest.join('.')
                                };
                            });

                            await setFieldValue(`formatConfig.${fieldName}`, value);
                            await setFieldTouched(`formatConfig.${fieldName}`, true, true);
                        }}
                        renderTags={(selected, getTagProps) =>
                            selected.map((option, index) => {
                                const { key: _key, ...tagProps } = getTagProps({ index });
                                return (
                                    <Chip
                                        key={option.id}
                                        label={option.label}
                                        {...tagProps}
                                        deleteIcon={<Icons.Close />}
                                    />
                                );
                            })
                        }
                        renderOption={(props, option, { selected }) => {
                            return (
                                <li {...props}>
                                    <Checkbox
                                        style={{ marginRight: 8 }}
                                        checked={selected}
                                    />
                                    {option.label}
                                </li>
                            );
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                fullWidth
                                variant='outlined'
                                id={`formatConfig.${fieldName}`}
                                name={`formatConfig.${fieldName}`}
                                sx={{
                                    '& .MuiInputBase-root': {
                                        backgroundColor: '#FFFFFF'
                                    }
                                }}
                                placeholder={translations.shopify!.selectMetaFieldPlaceholder}
                                error={touched.formatConfig?.[fieldName] && Boolean(errors.formatConfig?.[fieldName])}
                                helperText={<ErrorMessage name={`formatConfig.${fieldName}`} />}
                            />
                        )}
                    />
                    <HelperText>{translations.shopify!.metaFieldNamespaceHelperText}</HelperText>
                </Box>
            </FieldBox >
        );
    };

export default MetaFieldDropdown;
