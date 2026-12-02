import React from 'react';
import { useTranslation } from '@/store';
import { ErrorMessage, useFormikContext } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import FormControl from '@/components/ui/common/elements/form/FormControl';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { FormData, GeneratorSettingDefault } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/GeneratorForm';
import { Container, Header, Content } from '@/components/ui/pages/personalization-settings/rules-settings/GeneratorSettings/styles/TopSellSettings.style';

const TopSellSettings: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { values, errors, touched, setFieldValue, setFieldTouched } = useFormikContext<FormData>();

    return (
        <Container>
            <Header>
                <Typography>{translations.personalizationSettings!.generatorSettingsTopSellSettingsTitle}</Typography>
                <Typography>{translations.personalizationSettings!.generatorSettingsTopSellSettingsSubtitle}</Typography>
            </Header>
            <Content>
                <FormControl>
                    <label htmlFor="settings.topSell.rangeInDays">
                        {translations.personalizationSettings!.generatorSettingsTopSellRangeInDays}
                        <Tooltip
                            placement="top"
                            title={translations.personalizationSettings!.generatorSettingsTopSellRangeInDaysTooltip}>
                            <Icons.InfoOutlined />
                        </Tooltip>
                    </label>
                    <TextField
                        id="settings.topSell.rangeInDays"
                        name="settings.topSell.rangeInDays"
                        size="small"
                        value={values.settings.topSell.rangeInDays}
                        onChange={async (event: any) => {
                            await setFieldValue('settings.topSell.rangeInDays', event.target.value);
                            setFieldTouched('settings.topSell.rangeInDays', true);
                        }}
                        onKeyDown={() => setFieldTouched('settings.topSell.rangeInDays', true)}
                        onBlur={async (event: any) => {
                            if (+event.target.value < 7 || +event.target.value > 150) {
                                await setFieldValue('settings.topSell.rangeInDays', GeneratorSettingDefault.settings.topSell.rangeInDays);
                            } else {
                                await setFieldValue('settings.topSell.rangeInDays', Math.floor(+event.target.value));
                            }
                        }}
                        variant="outlined"
                        error={
                            !!(errors.settings?.topSell?.rangeInDays && touched.settings?.topSell?.rangeInDays) ||
                            false
                        }
                        helperText={<ErrorMessage name="settings.topSell.rangeInDays" />}
                        data-automationtestid='form-settings-topSell-rangeInDays'
                        type="number"
                        inputProps={{
                            min: 7,
                            max: 150
                        }}
                    />
                </FormControl>
                <FormControl>
                    <label htmlFor="settings.topSell.filterTopSellers">
                        {translations.personalizationSettings!.generatorSettingsFilterTopSellers}
                        <Tooltip
                            placement="top"
                            title={
                                <>
                                    <Box>
                                        {translations.personalizationSettings!.generatorSettingsFilterTopSellersTooltipLine1}
                                    </Box>
                                    <Box>
                                        {translations.personalizationSettings!.generatorSettingsFilterTopSellersTooltipLine2}
                                    </Box>
                                </>
                            }
                        >
                            <Icons.InfoOutlined />
                        </Tooltip>
                    </label>
                    <StandardSelect
                        size="small"
                        variant="outlined"
                        value={values.settings.topSell.filterTopSellers}
                        error={
                            !!(errors.settings?.topSell?.filterTopSellers && touched.settings?.topSell?.filterTopSellers) ||
                            false
                        }
                        onChange={async (event: any) => {
                            await setFieldValue('settings.topSell.filterTopSellers', event.target.value);
                            setFieldTouched('settings.topSell.filterTopSellers', true);
                        }}
                        helperText={<ErrorMessage name="settings.topSell.filterTopSellers" />}
                    >
                        <MenuItem key={0} value='1'>
                            {translations.personalizationSettings!.generatorSettingsFilterTopSellersTrueValue}
                        </MenuItem>
                        <MenuItem key={1} value='0'>
                            {translations.personalizationSettings!.generatorSettingsFilterTopSellersFalseValue}
                        </MenuItem>
                    </StandardSelect>
                </FormControl>
            </Content>
        </Container>
    );
};

export default TopSellSettings;
