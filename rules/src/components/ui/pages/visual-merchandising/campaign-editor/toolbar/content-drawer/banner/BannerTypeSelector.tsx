import { useState } from 'react';
import { useTranslation } from '@/store';
import { Campaign } from '@/models/Campaign';
import Box from '@/components/ui/common/elements/layout/Box';
import { ErrorMessage, FormikHelpers, FormikValues } from 'formik';
import Tab from '@/components/ui/common/elements/navigation/Tabs/Tab';
import TextField from '@/components/ui/common/elements/input/TextField';
import Tabs from '@/components/ui/common/elements/navigation/Tabs/Index';
import TabPanel from '@/components/ui/common/elements/navigation/Tabs/TabPanel';
import HtmlTab from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/HtmlTab';
import ImageTab from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/ImageTab';
import VideoTab from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/VideoTab';
import { FormControl } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/BannerForm.style';
import { Container, FormContainer, Title } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/banner/styles/BannerTypeSelector.style';

const BannerTypeSelector: React.FC<
    {
        setFieldValue: FormikHelpers<Campaign['contents'][0]>['setFieldValue'];
        setFieldTouched: FormikHelpers<Campaign['contents'][0]>['setFieldTouched'];
        touched: FormikValues;
        errors: FormikValues;
        values: FormikValues;
    }
> = (
    {
        setFieldValue,
        setFieldTouched,
        touched,
        errors,
        values
    }
) => {
        const tabIndices = { html: 0, image: 1, video: 2 };
        const [tabIndex, setTabIndex] = useState(tabIndices[values.type as keyof typeof tabIndices]);

        const { translations } = useTranslation();

        const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
            const typeMap = ['html', 'image', 'video'];
            setTabIndex(newValue);
            setFieldValue('type', typeMap[newValue]);
        };

        return (
            <Box>
                {
                    values.placement === 'inline'
                    && (
                        <FormControl>
                            <label htmlFor="src">{translations.campaignEditor!.bannerInlinePositionText}</label>
                            <TextField
                                name="src"
                                size='small'
                                variant='outlined'
                                value={values?.config?.inlineIndex ?? ''}
                                error={touched?.config?.inlineIndex && Boolean(errors?.config?.inlineIndex ?? false)}
                                helperText={<ErrorMessage name={'config.inlineIndex'} />}
                                onKeyDown={() => setFieldTouched('config.inlineIndex')}
                                onChange={(e) => {
                                    setFieldValue('config.inlineIndex', e.target.value);
                                }}
                            />
                        </FormControl>
                    )
                }
                <Container>
                    <Title>{translations.campaignEditor!.bannerTypeSelectorFormTitle}</Title>
                    <Tabs value={tabIndex} onChange={handleTabChange}>
                        <Tab
                            label={translations.campaignEditor!.bannerTypeSelectorHTML}
                            value={0}
                            onClick={() => setFieldValue('type', 'html')}
                        />
                        <Tab
                            label={translations.campaignEditor!.bannerTypeSelectorImage}
                            value={1}
                            onClick={() => setFieldValue('type', 'image')}
                        />
                        <Tab
                            label={translations.campaignEditor!.bannerTypeSelectorVideo}
                            value={2}
                            onClick={() => setFieldValue('type', 'video')}
                        />
                    </Tabs>

                    <FormContainer>
                        <TabPanel
                            value={tabIndex}
                            index={0}
                        >
                            <HtmlTab
                                values={values}
                                setFieldValue={setFieldValue}
                            />
                        </TabPanel>
                        <TabPanel
                            value={tabIndex}
                            index={1}
                        >
                            <ImageTab
                                values={values}
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                            />
                        </TabPanel>
                        <TabPanel
                            value={tabIndex}
                            index={2}
                        >
                            <VideoTab
                                values={values}
                                errors={errors}
                                touched={touched}
                                setFieldValue={setFieldValue}
                                setFieldTouched={setFieldTouched}
                            />
                        </TabPanel>
                    </FormContainer>
                </Container>
            </Box>
        );
    };

export default BannerTypeSelector;
