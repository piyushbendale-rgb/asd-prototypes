import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import { StoreConfigurationName } from '@/enums/store-configuration-name';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { AdobeCommerceFormatConfig } from '@/models/AdobeCommerceFormatConfig';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors, ErrorMessage } from 'formik';
import { VariantsGrouping, SubSectionSwatch, TitleBox, Title, CollapseButton, SubSection, InputLabel, AutoCompleteWithChip, Chip, Note, Divider, FormControl } from '@/components/ui/pages/data-connectors/data-sources/adobe-commerce/styles/VariantSettings.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: AdobeCommerceFormatConfig };

const VariantSettings: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        values: FormikValues,
        initialValues: FormikValues;
    }
> = (
    {
        setFieldValue,
        errors,
        touched,
        values,
        initialValues
    }
) => {

        const { translations } = useTranslation();
        const { storeConfigurations } = useAppSelector((state: RootState) => state.storeConfigurationsState);
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const variantOptions: string[] = JSON.parse(
            storeConfigurations?.find(
                ({ keyName }) =>
                    keyName === StoreConfigurationName.VARIANT_OPTION_NAMES
            )?.keyValue ?? '[]'
        );
        const [isExpanded, setExpanded] = useState(!isSiteIndexedAlready);

        return (
            <VariantsGrouping>
                <SubSectionSwatch>
                    <TitleBox>
                        <Title>{translations.adobeCommerce!.variantOptionSettingsLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            onClick={() => setExpanded(!isExpanded)}
                        />
                    </TitleBox>
                </SubSectionSwatch>

                {
                    isExpanded
                    && <>
                        <SubSection>
                            <FormControl>
                                <label htmlFor='formatConfig.groupBySourceFieldName'>
                                    {translations.adobeCommerce!.enableGroupByVariantOption}
                                </label>
                                <Autocomplete
                                    disableClearable
                                    id='formatConfig.groupBySourceFieldName'
                                    options={[
                                        ...variantOptions
                                            .sort((a, b) => a.localeCompare(b))
                                            .map((v) => ({ label: v, id: v })),
                                        { label: translations.adobeCommerce!.noneOption, id: '' }
                                    ]}
                                    value={{
                                        label: values.formatConfig.groupBySourceFieldName === ''
                                            ? translations.adobeCommerce!.noneOption
                                            : values.formatConfig.groupBySourceFieldName,
                                        id: values.formatConfig.groupBySourceFieldName
                                    }}
                                    onChange={(_, value) => {
                                        const selected = value as { label: string; id: string } | null;
                                        setFieldValue('formatConfig.groupBySourceFieldName', selected?.id ?? '');
                                    }}
                                    isOptionEqualToValue={(option, value) => option.label === value.label && option.id === value.id}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            size='small'
                                            fullWidth
                                            name='formatConfig.groupBySourceFieldName'
                                            variant='outlined'
                                            placeholder={translations.adobeCommerce!.selectedOptionSelectLabel}
                                            error={touched.formatConfig?.groupBySourceFieldName && Boolean(errors?.formatConfig?.groupBySourceFieldName ?? false)}
                                            helperText={<ErrorMessage name='formatConfig.groupBySourceFieldName' />}
                                        />
                                    )}
                                />
                                {values.formatConfig.groupBySourceFieldName !== initialValues.formatConfig.groupBySourceFieldName
                                    && <Note>
                                        <Typography>{translations.adobeCommerce!.groupByVariantWarning}</Typography>
                                    </Note>
                                }
                            </FormControl>
                        </SubSection>

                        <Divider />

                        <SubSection>
                            <TitleBox>
                                <Title>{translations.adobeCommerce!.enablePersonalizationAnalysisPriority}</Title>
                            </TitleBox>
                            <Box>
                                <InputLabel>
                                    {translations.adobeCommerce!.selectedPriorityOptionsText}
                                </InputLabel>
                                <FormControl sx={{ width: '100%' }}>
                                    <AutoCompleteWithChip
                                        multiple
                                        size="small"
                                        disableCloseOnSelect
                                        options={variantOptions.map((value) => ({ id: value, label: value }))}
                                        value={(values.formatConfig?.personalizationAnalysisGrouping ?? [])
                                            .map((value: string) => ({ id: value, label: value }))}
                                        isOptionEqualToValue={(option, value) => option.id === value.id}
                                        onChange={(_event, newValue) => {
                                            const updatedValues = (newValue as { id: string; label: string }[]).map(opt => String(opt.id));
                                            setFieldValue('formatConfig.personalizationAnalysisGrouping', updatedValues);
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
                                        renderOption={(props, option, { selected }) => (
                                            <li {...props}>
                                                <Checkbox
                                                    style={{ marginRight: 8 }}
                                                    checked={selected}
                                                />
                                                {option.label}
                                            </li>
                                        )}
                                        renderInput={(params) => (
                                            <TextField
                                                {...params}
                                                fullWidth
                                                name="formatConfig.personalizationAnalysisGrouping"
                                                variant="outlined"
                                                placeholder={translations.adobeCommerce!.selectedPriorityOptionsPlaceholder}
                                                error={touched.formatConfig?.personalizationAnalysisGrouping
                                                    && Boolean(errors?.formatConfig?.personalizationAnalysisGrouping ?? false)
                                                }
                                                helperText={<ErrorMessage name="formatConfig.personalizationAnalysisGrouping" />}
                                            />
                                        )}
                                    />
                                </FormControl>
                            </Box>
                        </SubSection>
                    </>
                }
            </VariantsGrouping>
        );
    };

export default VariantSettings;
