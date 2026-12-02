import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { BigCommerceFormatConfig } from '@/models/BigCommerceFormatConfig';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { FormikHelpers, FormikValues, FormikTouched, FormikErrors } from 'formik';
import { Section, TitleBox, Title, SubTitle, CollapseButton, SubSection, FieldBox, FieldBoxLabel } from '@/components/ui/pages/data-connectors/data-sources/big-commerce/styles/BlogDataSource.style';

type FormData = Omit<Feed, 'formatConfig'> & {
    formatConfig: BigCommerceFormatConfig & {
        metaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>,
        variantMetaFieldNamespaceKeyWhitelistArr: Array<{ key: string, namespace: string }>
    }
} & { newUsername?: string, newPassword?: string };

const BlogDataSource: React.FC<
    {
        setFieldValue: FormikHelpers<FormData>['setFieldValue'],
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'],
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        values: FormikValues
    }
> = (
    {
        setFieldValue,
        values
    }
) => {

        const { translations } = useTranslation();
        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isExpanded, setExpanded] = useState(!isSiteIndexedAlready);

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.bigCommerce!.blogDataSourceLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            onClick={() => setExpanded(!isExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.bigCommerce!.blogDataSourceDescription}
                    </SubTitle>
                </SubSection>

                {
                    isExpanded
                    && <>
                        <SubSection
                            shadow={true}
                            checked={values.formatConfig.includeUnpublishedPosts}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.includeUnpublishedPosts'
                                    name='formatConfig.includeUnpublishedPosts'
                                    checked={values.formatConfig.includeUnpublishedPosts}
                                    onChange={(e) => setFieldValue('formatConfig.includeUnpublishedPosts', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.bigCommerce!.includeUnpublishedPosts}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>
                    </>
                }
            </Section>
        );
    };

export default BlogDataSource;
