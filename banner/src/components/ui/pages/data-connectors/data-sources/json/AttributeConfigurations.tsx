import { useState } from 'react';
import { Feed } from '@/models/Feeds';
import { FormikHelpers, FormikValues } from 'formik';
import { JSONFormatConfig } from '@/models/JSONFormatConfig';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { CollapseButton, FieldBox, FieldBoxLabel, Section, SubSection, SubTitle, Title, TitleBox } from '@/components/ui/pages/data-connectors/data-sources/json/styles/AttributeConfigurations.style';

type FormData = Omit<Feed, 'formatConfig'> & { formatConfig: JSONFormatConfig } & { newUsername?: string, newPassword?: string };

const AttributeConfigurations: React.FC<
    {
        values: FormikValues;
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
    }
> = (
    {
        values,
        setFieldValue,
    }
) => {

        const { isSiteIndexedAlready } = useAppSelector((state: RootState) => state.feedsState);
        const [isExpanded, setExpanded] = useState(!isSiteIndexedAlready);
        const { translations } = useTranslation();

        return (
            <Section>
                <SubSection>
                    <TitleBox>
                        <Title>{translations.json!.attributeConfigurationLabel}</Title>
                        <CollapseButton
                            icon={'CompressOutlined'}
                            onClick={() => setExpanded(!isExpanded)}
                        />
                    </TitleBox>
                    <SubTitle>
                        {translations.json!.attributeConfigurationDescription}
                    </SubTitle>
                </SubSection>

                {
                    isExpanded
                    && <>
                        <SubSection
                            shadow={true}
                        >
                            <FieldBox>
                                <Checkbox
                                    id='formatConfig.includesIdKey'
                                    name='formatConfig.includesIdKey'
                                    checked={values.formatConfig.includesIdKey}
                                    onChange={(e) => setFieldValue('formatConfig.includesIdKey', e.target.checked)}
                                />
                                <FieldBoxLabel>{translations.json!.includeIdKey}</FieldBoxLabel>
                            </FieldBox>
                        </SubSection>
                    </>
                }
            </Section>
        );
    };

export default AttributeConfigurations;
