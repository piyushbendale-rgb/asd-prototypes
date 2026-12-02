import { Feed } from '@/models/Feeds';
import theme from '@/components/theme';
import { useTranslation } from '@/store';
import { FormikHelpers, FormikValues } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { BigCommerceFormatConfig } from '@/models/BigCommerceFormatConfig';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { FieldBox, InputLabel } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/styles/MetaFieldForm.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: BigCommerceFormatConfig & {
        metaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>
    }
} & { newUsername?: string, newPassword?: string };

const MetaFieldForm: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        values: FormikValues;
        fieldName: string;
    }
> = (
    {
        setFieldValue,
        values,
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
                <Box sx={{ width: '100%' }}>
                    <Box>
                        {
                            (values['formatConfig'][fieldName] as Array<{ key: string, namespace: string }>)
                                ?.map(({ key, namespace }, index) => {
                                    return (
                                        <Box key={index} sx={{ display: 'flex', gap: 2, mt: 1 }}>
                                            <Box sx={{ width: '50%' }}>
                                                <InputLabel>
                                                    {translations.bigCommerce!.metaFieldNamespaceLabel}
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
                                                    placeholder={translations.bigCommerce!.metaFieldNamespacePlaceholder}
                                                />
                                            </Box>
                                            <Box sx={{ width: '50%' }}>
                                                <InputLabel>
                                                    {translations.bigCommerce!.metaFieldKeyLabel}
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
                                                        placeholder={translations.bigCommerce!.metaFieldKeyPlaceholder}
                                                    />
                                                    {index > 0 && (
                                                        <IconButton
                                                            tooltip={'Remove'}
                                                            icon='RemoveCircleOutline'
                                                            onClick={() => onRemoveFilter(index)}
                                                        />
                                                    )}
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
                            {translations.bigCommerce!.metaFieldAddLabel}
                        </Button>
                    </Box>
                </Box>
            </FieldBox >
        );
    };

export default MetaFieldForm;
