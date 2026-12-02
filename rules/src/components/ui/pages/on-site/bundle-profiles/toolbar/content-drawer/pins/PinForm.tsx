import Box from '@/components/ui/common/elements/layout/Box';
import { Formik, ErrorMessage, useFormikContext } from 'formik';
import { RootState, useTranslation, useAppSelector } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { FormData } from '@/components/ui/pages/on-site/bundle-profiles/RecommendationForm';
import { validationSchema } from '@/components/ui/pages/on-site/bundle-profiles/toolbar/content-drawer/pins/validation-schema';
import { Wrapper, Label, Container, Action } from '@/components/ui/pages/on-site/bundle-profiles/toolbar/content-drawer/pins/styles/PinForm.style';

const PinForm: React.FC<
    {
        handleClick: (_position: number) => void;
        handleReset: () => void;
    }
> = (
    {
        handleClick,
        handleReset
    }
) => {

        const { translations } = useTranslation();
        const { values } = useFormikContext<FormData>();
        const { recTypes } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);
        const isBundleSeed = [
            recTypes.CROSS_SELL_BUNDLE,
            recTypes.SEARCH_CROSS_SELL_BUNDLE,
            recTypes.TRENDING_BUNDLE,
            recTypes.SESSION_BUNDLE
        ].includes(values.recType);

        const lastPinnedPosition = (values.pinningRules?.[values.pinningRules.length - 1]?.slot
            ?? (isBundleSeed ? 0 : -1)) + 1;

        return (
            <Formik
                enableReinitialize
                initialValues={{
                    position: lastPinnedPosition + 1
                }}
                validationSchema={() => validationSchema(translations, isBundleSeed, values.pinningRules?.length || 0)}
                onSubmit={(formData: { position: number }) => handleClick(formData.position)}
            >
                {({ errors, touched, values, handleSubmit, handleChange, resetForm }) => {
                    return (
                        <Box
                            data-automationtestid='form'
                            style={{ width: '100%' }}
                        >
                            <Container>
                                <Label>
                                    {translations.bundleProfiles!.pinLimitLabel}
                                </Label>
                                <Wrapper>
                                    <TextField
                                        size='small'
                                        id='position'
                                        name='position'
                                        variant='outlined'
                                        value={values.position}
                                        onClick={(e) => e.stopPropagation()}
                                        onChange={(e) => {
                                            handleChange({
                                                target: { name: 'position', value: e.target.value }
                                            });
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                handleSubmit();
                                            }
                                        }}
                                        error={(errors.position && touched.position) || false}
                                        helperText={<ErrorMessage name='position' />}
                                    />
                                    <Action>
                                        <IconButton
                                            icon='CheckCircleOutlined'
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleSubmit();
                                            }}
                                        />
                                        <IconButton
                                            icon='CancelOutlined'
                                            onClick={() => {
                                                handleReset();
                                                resetForm();
                                            }}
                                        />
                                    </Action>
                                </Wrapper>
                            </Container>
                        </Box>
                    );
                }
                }
            </Formik>
        );
    };

export default PinForm;
