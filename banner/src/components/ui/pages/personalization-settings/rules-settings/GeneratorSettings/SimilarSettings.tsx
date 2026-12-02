import React from 'react';
import { useTranslation } from '@/store';
import Link from '@/components/ui/common/link/Index';
import { ErrorMessage, useFormikContext } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormData } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/GeneratorForm';
import { Container, Header, Content, LinkContainer } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/styles/SimilarSettings.style';

const options = [
    { value: 'Att1', label: 'Att1' },
    { value: 'AnyAtt1', label: 'AnyAtt1' },
    { value: 'Att2', label: 'Att2' },
    { value: 'AnyAtt1&2', label: 'AnyAtt1&2' },
    { value: 'Att1&2', label: 'Att1&2' },
];

const SimilarSettings: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { values, errors, touched, setFieldValue } = useFormikContext<FormData>();
    return (
        <Container>
            <Header>
                <Typography>{translations.personalizationSettings!.generatorSettingsSimilarSettingsTitle}</Typography>
                <Typography>{translations.personalizationSettings!.generatorSettingsSimilarSettingsSubtitle}</Typography>
            </Header>
            <Content>
                <FormControl>
                    <label htmlFor="settings.similar.clickStreamRule">
                        {translations.personalizationSettings!.generatorSettingsSimilarClickStreamRule}
                        <Tooltip
                            placement="top"
                            title={
                                <LinkContainer>
                                    <span>
                                        {translations.personalizationSettings!.generatorSettingsSimilarClickStreamRuleTooltipLine1}
                                    </span>
                                    <ReplaceStringKeyword
                                        inputText={translations.personalizationSettings!.generatorSettingsSimilarClickStreamRuleTooltipLine2Link}
                                        searchText='read-more-link'
                                    >
                                        <Link
                                            href="https://app.getguru.com/card/cgx6XEqi/Personalization-Settings-Generator-Settings-tab-for-Admins-only#:~:text=SimilarClickStreamRule"
                                            target='_blank'
                                            label={translations.personalizationSettings!.generatorSettingsSimilarClickStreamRuleTooltipLine2ReadMore}
                                            showUnderline={true}
                                        />
                                    </ReplaceStringKeyword>
                                </LinkContainer>
                            }
                        >
                            <Icons.InfoOutlined />
                        </Tooltip>
                    </label>
                    <StandardSelect
                        size="small"
                        variant="outlined"
                        value={values.settings.similar.clickStreamRule}
                        error={
                            !!(errors.settings?.similar?.clickStreamRule && touched.settings?.similar?.clickStreamRule) ||
                            false
                        }
                        onChange={async (event: any) => {
                            await setFieldValue('settings.similar.clickStreamRule', event.target.value);
                        }}
                        helperText={<ErrorMessage name="settings.similar.clickStreamRule" />}
                    >
                        {options.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </StandardSelect>
                </FormControl>
                <FormControl>
                    <label htmlFor="settings.similar.topSellerRule">
                        {translations.personalizationSettings!.generatorSettingsSimilarTopSellerRule}
                        <Tooltip
                            placement="top"
                            title={
                                <LinkContainer>
                                    <span>
                                        {translations.personalizationSettings!.generatorSettingsSimilarTopSellerRuleTooltipLine1}
                                    </span>
                                    <ReplaceStringKeyword
                                        inputText={translations.personalizationSettings!.generatorSettingsSimilarTopSellerRuleTooltipLine2Link}
                                        searchText='read-more-link'
                                    >
                                        <Link
                                            href="https://app.getguru.com/card/cgx6XEqi/Personalization-Settings-Generator-Settings-tab-for-Admins-only#:~:text=SimilarTopSellerRule"
                                            target='_blank'
                                            label={translations.personalizationSettings!.generatorSettingsSimilarTopSellerRuleTooltipLine2ReadMore}
                                            showUnderline={true}
                                        />
                                    </ReplaceStringKeyword>
                                </LinkContainer>
                            }
                        >
                            <Icons.InfoOutlined />
                        </Tooltip>
                    </label>
                    <StandardSelect
                        size="small"
                        variant="outlined"
                        value={values.settings.similar.topSellerRule}
                        error={
                            !!(errors.settings?.similar?.topSellerRule && touched.settings?.similar?.topSellerRule) ||
                            false
                        }
                        onChange={async (event: any) => {
                            await setFieldValue('settings.similar.topSellerRule', event.target.value);
                        }}
                        helperText={<ErrorMessage name="settings.similar.topSellerRule" />}
                    >
                        {options.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </StandardSelect>
                </FormControl>
            </Content>
        </Container>
    );
};

export default SimilarSettings;
