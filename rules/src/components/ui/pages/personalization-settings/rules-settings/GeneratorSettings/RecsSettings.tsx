import React from 'react';
import { useTranslation } from '@/store';
import { ErrorMessage, useFormikContext } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { FormData, GeneratorSettingDefault } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/GeneratorForm';
import { Content, Header, Container, Row } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/styles/RecsSettings.style';

const RecsSettings: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { values, errors, touched, setFieldValue, setFieldTouched } = useFormikContext<FormData>();

    return (
        <Container>
            <Header>
                <Typography>{translations.personalizationSettings!.generatorSettingsRecsSettingsTitle}</Typography>
                <Typography>{translations.personalizationSettings!.generatorSettingsRecsSettingsSubtitle}</Typography>
            </Header>
            <Content>
                <Row>
                    <FormControl>
                        <label htmlFor="settings.recs.salesMonths">
                            {translations.personalizationSettings!.generatorSettingsSalesMonthsForRecs}
                            <Tooltip
                                placement="top"
                                title={translations.personalizationSettings!.generatorSettingsSalesMonthsForRecsTooltip}>
                                <Icons.InfoOutlined />
                            </Tooltip>
                        </label>
                        <TextField
                            id="settings.recs.salesMonths"
                            name="settings.recs.salesMonths"
                            size="small"
                            value={values.settings.recs.salesMonths}
                            onChange={async (event: any) => {
                                await setFieldValue('settings.recs.salesMonths', event.target.value);
                                setFieldTouched('settings.recs.salesMonths', true);
                            }}
                            onKeyDown={() => setFieldTouched('settings.recs.salesMonths', true)}
                            onBlur={async (event: any) => {
                                if (+event.target.value < 1 || +event.target.value > 60) {
                                    await setFieldValue('settings.recs.salesMonths', GeneratorSettingDefault.settings.recs.salesMonths);
                                } else {
                                    await setFieldValue('settings.recs.salesMonths', Math.floor(+event.target.value));
                                }
                            }}
                            variant="outlined"
                            error={
                                !!(errors.settings?.recs?.salesMonths && touched.settings?.recs?.salesMonths) ||
                                false
                            }
                            helperText={<ErrorMessage name="settings.recs.salesMonths" />}
                            data-automationtestid='form-settings-recs-salesMonths'
                            type="number"
                            inputProps={{
                                min: 1,
                                max: 60
                            }}
                        />
                    </FormControl>
                    <FormControl>
                        <label htmlFor="settings.recs.clickStreamWeeks">
                            {translations.personalizationSettings!.generatorSettingsClickStreamWeeksForRecs}
                            <Tooltip
                                placement="top"
                                title={translations.personalizationSettings!.generatorSettingsClickStreamWeeksForRecsTooltip}>
                                <Icons.InfoOutlined />
                            </Tooltip>
                        </label>
                        <TextField
                            id="settings.recs.clickStreamWeeks"
                            name="settings.recs.clickStreamWeeks"
                            size="small"
                            value={values.settings.recs.clickStreamWeeks}
                            onChange={async (event: any) => {
                                await setFieldValue('settings.recs.clickStreamWeeks', event.target.value);
                                setFieldTouched('settings.recs.clickStreamWeeks', true);
                            }}
                            onKeyDown={() => setFieldTouched('settings.recs.clickStreamWeeks', true)}
                            onBlur={async (event: any) => {
                                if (+event.target.value < 1 || +event.target.value > 78) {
                                    await setFieldValue('settings.recs.clickStreamWeeks', GeneratorSettingDefault.settings.recs.clickStreamWeeks);
                                } else {
                                    await setFieldValue('settings.recs.clickStreamWeeks', Math.floor(+event.target.value));
                                }
                            }}
                            variant="outlined"
                            error={
                                !!(errors.settings?.recs?.clickStreamWeeks && touched.settings?.recs?.clickStreamWeeks) ||
                                false
                            }
                            helperText={<ErrorMessage name="settings.recs.clickStreamWeeks" />}
                            data-automationtestid='form-settings-recs-clickStreamWeeks'
                            type="number"
                            inputProps={{
                                min: 1,
                                max: 78
                            }}
                        />
                    </FormControl>
                </Row>
                <Row>
                    <FormControl>
                        <label htmlFor="settings.recs.searchWeeks">
                            {translations.personalizationSettings!.generatorSettingsSearchWeeksForRecs}
                            <Tooltip
                                placement="top"
                                title={translations.personalizationSettings!.generatorSettingsSearchWeeksForRecsTooltip}>
                                <Icons.InfoOutlined />
                            </Tooltip>
                        </label>
                        <TextField
                            id="settings.recs.searchWeeks"
                            name="settings.recs.searchWeeks"
                            size="small"
                            value={values.settings.recs.searchWeeks}
                            onChange={async (event: any) => {
                                await setFieldValue('settings.recs.searchWeeks', event.target.value === '' ? '' : Number(event.target.value));
                                setFieldTouched('settings.recs.searchWeeks', true);
                            }}
                            onKeyDown={() => setFieldTouched('settings.recs.searchWeeks', true)}
                            onBlur={async (event: any) => {
                                if (event.target.value === '' || +event.target.value < 0 || +event.target.value > 52) {
                                    await setFieldValue('settings.recs.searchWeeks', GeneratorSettingDefault.settings.recs.searchWeeks);
                                } else {
                                    await setFieldValue('settings.recs.searchWeeks', Math.floor(+event.target.value));
                                }
                            }}
                            variant="outlined"
                            error={
                                !!(errors.settings?.recs?.searchWeeks && touched.settings?.recs?.searchWeeks) ||
                                false
                            }
                            helperText={<ErrorMessage name="settings.recs.searchWeeks" />}
                            data-automationtestid='form-settings-recs-searchWeeks'
                            type="number"
                            inputProps={{
                                min: 0,
                                max: 52
                            }}
                        />
                    </FormControl>
                    <FormControl>
                        <label htmlFor="settings.recs.numTopSearches">
                            {translations.personalizationSettings!.generatorSettingsNumTopSearchesForRecs}
                            <Tooltip
                                placement="top"
                                title={translations.personalizationSettings!.generatorSettingsNumTopSearchesForRecsTooltip}>
                                <Icons.InfoOutlined />
                            </Tooltip>
                        </label>
                        <TextField
                            id="settings.recs.numTopSearches"
                            name="settings.recs.numTopSearches"
                            size="small"
                            value={values.settings.recs.numTopSearches}
                            onChange={async (event: any) => {
                                await setFieldValue('settings.recs.numTopSearches', event.target.value === '' ? '' : Number(event.target.value));
                                setFieldTouched('settings.recs.numTopSearches', true);
                            }}
                            onKeyDown={() => setFieldTouched('settings.recs.numTopSearches', true)}
                            onBlur={async (event: any) => {
                                if (event.target.value === '' || +event.target.value < 0 || +event.target.value > 50000) {
                                    await setFieldValue('settings.recs.numTopSearches', GeneratorSettingDefault.settings.recs.numTopSearches);
                                } else {
                                    await setFieldValue('settings.recs.numTopSearches', Math.floor(+event.target.value));
                                }
                            }}
                            variant="outlined"
                            error={
                                !!(errors.settings?.recs?.numTopSearches && touched.settings?.recs?.numTopSearches) ||
                                false
                            }
                            helperText={<ErrorMessage name="settings.recs.numTopSearches" />}
                            data-automationtestid='form-settings-recs-numTopSearches'
                            type="number"
                            inputProps={{
                                min: 0,
                                max: 50000
                            }}
                        />
                    </FormControl>
                </Row>
            </Content>
        </Container>
    );
};

export default RecsSettings;
