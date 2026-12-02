import React, { useEffect } from 'react';
import { ErrorMessage, useFormikContext } from 'formik';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppDispatch, useAppSelector } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { getSiteRecommendationTemplateParametersAction } from '@/store/site-recommendation-profiles/action';
import { FormControl } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/details/styles/DetailsTemplateParams.style';

const DetailsTemplateParams: React.FC = () => {
    const { values, errors, touched, setFieldTouched, setFieldValue } = useFormikContext<FormData>();
    const { selectedTemplateParameters, recommendationTemplates } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
    const appDispatch = useAppDispatch();
    const templateName = recommendationTemplates.find(template => template.activeVersionId === values.bundleVersionId)?.templateName ?? '';

    useEffect(() => {
        if (values.bundleVersionId) {
            if (templateName && !selectedTemplateParameters?.[templateName]) {
                appDispatch(getSiteRecommendationTemplateParametersAction(templateName));
            } else {
                setFieldValue('params', {
                    ...(selectedTemplateParameters?.[templateName]
                        ?.reduce((acc, param) => ({ ...acc, [param.name]: param.default?.string }), {})
                        ?? {}
                    ),
                    ...values.params
                });
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [values.bundleVersionId, selectedTemplateParameters]);

    if (!templateName || !selectedTemplateParameters[templateName]) return null;

    return (
        <>
            {selectedTemplateParameters[templateName]?.map(param => (
                <Box key={param.name}>
                    <FormControl fullWidth >
                        <label htmlFor='threshold'>
                            {param.label}
                        </label>
                        <TextField
                            id={param.name}
                            name={param.name}
                            size='small'
                            value={values.params[param.name]}
                            onChange={(event: any) => {
                                setFieldValue(`params.${param.name}`, event.target.value);
                            }}
                            onKeyDown={() => setFieldTouched(`params.${param.name}`)}
                            fullWidth
                            variant='outlined'
                            error={!!(errors.params?.[param.name] && touched.params?.[param.name]) || false}
                            type={param.type.input}
                            helperText={<ErrorMessage name={`params.${param.name}`} />}
                            data-automationtestid={`form-label-params.${param.name}`}
                        />
                    </FormControl>
                </Box>
            ))}
        </>
    );
};

export default DetailsTemplateParams;
