import { useTranslation, useAppSelector, RootState } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import { ErrorMessage, FormikErrors, FormikHelpers, FormikTouched, FormikValues } from 'formik';
import { FormData } from '@/components/ui/pages/search-optimizations/conversational-search/ConfigurationsForm';
import { Card, SectionRow, SectionContent, DividerLine, Note } from '@/components/ui/pages/search-optimizations/conversational-search/styles/ConversationalFieldConfigurations.style';

const ConversationalFieldConfigurations: React.FC<
    {
        errors: FormikErrors<FormData>;
        touched: FormikTouched<FormData>;
        setFieldTouched: FormikHelpers<FormData>['setFieldTouched'];
        setFieldValue: FormikHelpers<FormData>['setFieldValue'];
        handleChange: React.ChangeEventHandler<HTMLInputElement>;
        values: FormikValues;
    }
> = (
    {
        errors,
        touched,
        setFieldTouched,
        setFieldValue,
        handleChange,
        values
    }
) => {
        const { translations } = useTranslation();
        const { recommendations } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);

        return (
            <>
                <Card checked={values.similarProductRecommendationsEnabled}>
                    <SectionRow>
                        <Checkbox
                            id='similarProductRecommendationsEnabled'
                            checked={values.similarProductRecommendationsEnabled}
                            onChange={(e) => {
                                handleChange(e);
                                if (!e.target.checked) {
                                    setFieldValue('recommendationProfileId', 0);
                                    setFieldTouched('recommendationProfileId', false);
                                } else {
                                    setFieldTouched('recommendationProfileId', true);
                                }
                            }}
                        />
                        <Typography>
                            {translations.conversationalSearch!.similarProductRecommendationsLabel}
                        </Typography>
                    </SectionRow>
                    <DividerLine />
                    <SectionContent>
                        <Typography>
                            {translations.conversationalSearch!.similarProductRecommendationsSubTitle}
                        </Typography>
                        <Typography>
                            {translations.conversationalSearch!.similarProductNamespaceLabel}
                            {values.similarProductRecommendationsEnabled && <span> *</span>}
                        </Typography>
                    </SectionContent>
                    <Autocomplete
                        options={recommendations
                            .filter((rec) => rec.recType === 'similar')
                            .map((rec) => ({
                                id: rec.id ?? 0,
                                label: rec.label ?? '',
                            }))}
                        value={
                            values.recommendationProfileId
                                ? (() => {
                                    const matched = recommendations
                                        .find((rec) => rec.id === Number(values.recommendationProfileId));
                                    return matched
                                        ? { id: matched.id ?? 0, label: matched.label ?? '' }
                                        : { id: Number(values.recommendationProfileId), label: String(values.recommendationProfileId) };
                                })()
                                : null
                        }
                        disabled={!values.similarProductRecommendationsEnabled}
                        onChange={async (_, value) => {
                            const fieldValue = value as { label: string; id: number; } | null;
                            if (!fieldValue) {
                                await setFieldValue('recommendationProfileId', 0);
                                setFieldTouched('recommendationProfileId', true);
                            } else {
                                await setFieldValue('recommendationProfileId', fieldValue.id);
                                setFieldTouched('recommendationProfileId', true);
                            }
                        }}
                        isOptionEqualToValue={(option, value) => option.id === value.id}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                fullWidth
                                name='recommendationProfileId'
                                size='small'
                                variant='outlined'
                                value={values.recommendationProfileId}
                                error={touched.recommendationProfileId
                                    && Boolean(errors?.recommendationProfileId ?? false)}
                                placeholder={translations.conversationalSearch!.similarProductPlaceholder}
                                helperText={<ErrorMessage name={'recommendationProfileId'} />}
                            />
                        )}
                    />
                    {!!values.recommendationProfileId
                        && !recommendations
                            .find((rec) => rec.id === Number(values.recommendationProfileId))
                        && (
                            <Note>
                                <Typography>{translations.conversationalSearch!.recommendationProfileUnavailableWarning}</Typography>
                            </Note>
                        )}
                </Card>
                <Card checked={values.imageAssistedSearchEnabled}>
                    <SectionRow>
                        <Checkbox
                            id='imageAssistedSearchEnabled'
                            checked={values.imageAssistedSearchEnabled}
                            onChange={handleChange}
                        />
                        <Typography>
                            {translations.conversationalSearch!.imageAssistedSearchLabel}
                        </Typography>
                    </SectionRow>
                    <DividerLine />
                    <SectionContent>
                        <Typography>
                            {translations.conversationalSearch!.imageAssistedSearchSubTitle}
                        </Typography>
                    </SectionContent>
                </Card>
            </>
        );
    };

export default ConversationalFieldConfigurations;
