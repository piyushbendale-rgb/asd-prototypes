import React from 'react';
import { useTranslation } from '@/store';
import { ErrorMessage, useFormikContext } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { FormData, GeneratorSettingDefault } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/GeneratorForm';
import { Container, Header, Content } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/styles/MinMaxSettings.style';

const MinMaxSettings: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { values, errors, touched, setFieldValue, setFieldTouched } = useFormikContext<FormData>();

    return (
        <Container>
            <Header>
                <Typography>{translations.personalizationSettings!.generatorSettingsMinMaxSettingsTitle}</Typography>
                <Typography>{translations.personalizationSettings!.generatorSettingsMinMaxSettingsSubtitle}</Typography>
            </Header>
            <Content>
                <FormControl>
                    <label htmlFor="settings.minMax.minLikelihood">
                        {translations.personalizationSettings!.generatorSettingsMinimumLikelihood}
                        <Tooltip
                            placement="top"
                            title={translations.personalizationSettings!.generatorSettingsMinimumLikelihoodTooltip}>
                            <Icons.InfoOutlined />
                        </Tooltip>
                    </label>
                    <TextField
                        id="settings.minMax.minLikelihood"
                        name="settings.minMax.minLikelihood"
                        size="small"
                        value={values.settings.minMax.minLikelihood}
                        onChange={async (event: any) => {
                            await setFieldValue('settings.minMax.minLikelihood', event.target.value);
                            setFieldTouched('settings.minMax.minLikelihood', true);
                        }}
                        onBlur={async (event: any) => {
                            if (+event.target.value < 1 || +event.target.value > 5) {
                                await setFieldValue('settings.minMax.minLikelihood', GeneratorSettingDefault.settings.minMax.minLikelihood);
                            }
                            else {
                                await setFieldValue('settings.minMax.minLikelihood', Math.floor(+event.target.value));
                            }
                        }}
                        onKeyDown={() => setFieldTouched('settings.minMax.minLikelihood', true)}
                        variant="outlined"
                        error={
                            !!(errors.settings?.minMax?.minLikelihood && touched.settings?.minMax?.minLikelihood) ||
                            false
                        }
                        helperText={<ErrorMessage name="settings.minMax.minLikelihood" />}
                        data-automationtestid='form-settings-minMax-minLikelihood'
                        type="number"
                        inputProps={{
                            min: 1,
                            max: 5
                        }}
                    />
                </FormControl>
                <FormControl>
                    <label htmlFor="settings.minMax.minCommon">
                        {translations.personalizationSettings!.generatorSettingsMinimumCommon}
                        <Tooltip
                            placement="top"
                            title={translations.personalizationSettings!.generatorSettingsMinimumCommonTooltip}>
                            <Icons.InfoOutlined />
                        </Tooltip>
                    </label>
                    <TextField
                        id="settings.minMax.minCommon"
                        name="settings.minMax.minCommon"
                        size="small"
                        value={values.settings.minMax.minCommon}
                        onChange={async (event: any) => {
                            await setFieldValue('settings.minMax.minCommon', event.target.value);
                            setFieldTouched('settings.minMax.minCommon', true);
                        }}
                        onKeyDown={() => setFieldTouched('settings.minMax.minCommon', true)}
                        onBlur={async (event: any) => {
                            if (+event.target.value < 1 || +event.target.value > 5) {
                                await setFieldValue('settings.minMax.minCommon', GeneratorSettingDefault.settings.minMax.minCommon);
                            } else {
                                await setFieldValue('settings.minMax.minCommon', Math.floor(+event.target.value));
                            }
                        }}
                        variant="outlined"
                        error={
                            !!(errors.settings?.minMax?.minCommon && touched.settings?.minMax?.minCommon) ||
                            false
                        }
                        helperText={<ErrorMessage name="settings.minMax.minCommon" />}
                        data-automationtestid='form-settings-minMax-minCommon'
                        type="number"
                        inputProps={{
                            min: 1,
                            max: 5
                        }}
                    />
                </FormControl>
            </Content>
        </Container>
    );
};

export default MinMaxSettings;
