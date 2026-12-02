import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { ShopifyFormatConfig } from '@/models/ShopifyFormatConfig';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { BlogAutocomplete, Section, TitleBox, Title, SubTitle, CollapseButton, SubSection, InputLabel } from '@/components/ui/pages/data-connectors/data-sources/shopify/styles/BlogDataSource.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: ShopifyFormatConfig & {
        metaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceWhitelistArr: Array<{ key: string, namespace: string }>
    }
};
const BlogDataSource: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        values: FormikValues,
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
    }
> = (
    {
        setFieldValue,
        values,
        errors,
        touched
    }
) => {

        const { translations } = useTranslation();
        const shopify = useAppSelector((state: RootState) => state.shopifyEtlState);
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isManuallyExpanded, setManuallyExpanded] = useState(!isSiteIndexedAlready);
        const hasSectionErrors = Boolean(
            (errors.formatConfig?.blogTitle && touched.formatConfig?.blogTitle)
        );

        if (hasSectionErrors && !isManuallyExpanded) {
            setManuallyExpanded(true);
        }

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.shopify!.blogDataSourceLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            disabled={hasSectionErrors}
                            onClick={() => setManuallyExpanded(!isManuallyExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.shopify!.blogDataSourceDescription}
                    </SubTitle>
                </SubSection>
                {
                    isManuallyExpanded
                    && <>
                        {
                            shopify.blogs && shopify.blogs.length > 0
                            && <SubSection>
                                <InputLabel>
                                    {translations.shopify!.blogTitle}
                                    <span> *</span>
                                </InputLabel>
                                <BlogAutocomplete
                                    multiple
                                    size='small'
                                    id='blogTitle'
                                    disableListWrap
                                    disableCloseOnSelect
                                    forcePopupIcon={false}
                                    options={shopify.blogs.map(b => ({ id: b.title, label: b.title }))}
                                    isOptionEqualToValue={(option, value) => option.label === value.label}
                                    value={values.formatConfig?.blogTitle?.map((b: string) => ({ id: b, label: b })) ?? []}
                                    onChange={(_event, newValue) => {
                                        const fieldValue = newValue as { label: string; id: string | number }[];
                                        setFieldValue('formatConfig.blogTitle', fieldValue.map(f => f.id));
                                    }}
                                    renderOption={(props, option, { selected }) => {
                                        const { key, ...optionProps } = props;
                                        return (
                                            <li key={key} {...optionProps}>
                                                <Checkbox checked={selected} />
                                                {option.label}
                                            </li>
                                        );
                                    }}
                                    renderInput={(params) => (
                                        <TextField {...params}
                                            variant="outlined"
                                            placeholder={translations.shopify!.blogTitleSelectLabel}
                                            error={touched.formatConfig?.blogTitle && Boolean(errors?.formatConfig?.blogTitle ?? false)}
                                            helperText={<ErrorMessage name='formatConfig.blogTitle' />}
                                        />
                                    )}
                                />
                            </SubSection>
                        }
                    </>
                }
            </Section >
        );
    };

export default BlogDataSource;
