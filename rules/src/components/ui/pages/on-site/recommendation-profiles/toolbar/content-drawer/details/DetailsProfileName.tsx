import React, { useMemo } from 'react';
import debounce from 'lodash/debounce';
import { ErrorMessage, useFormikContext } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setEditorHeaderValuesAction } from '@/store/site-recommendation-editor/action';
import { FormData } from '@/components/ui/pages/on-site/recommendation-profiles/RecommendationForm';
import { FormControl, FieldText } from '@/components/ui/pages/on-site/recommendation-profiles/toolbar/content-drawer/details/styles/DetailsProfileName.style';

const slug = (str: string) => {
    return str
        .toLowerCase().replace(/[^\p{Ll}\p{N}]+/gu, '-')
        .replace(/^-+|-+$/g, '')
        .trim()
        .slice(0, 40);
};

const sanitizeProfileName = (text: string) => {
    if (!text) return '';
    return text
        .replace(/[^\p{L}\p{N}\-\/:;()$&@?!’\[\]{}#%+\*|~<>]/gu, ' ')
        .replace(/\s+/g, ' ')
        .replace(/^\s+/, '');
};

const DetailsProfileName: React.FC = () => {
    const { translations } = useTranslation();
    const { profileEditorFormState } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);
    const { values, errors, touched, setFieldTouched, setFieldValue } = useFormikContext<FormData>();
    const appDispatch = useAppDispatch();

    const debouncedUpdateHeader = useMemo(
        () => debounce((label: string) => {
            appDispatch(setEditorHeaderValuesAction({ label }));
        }, 200),
        [appDispatch]
    );

    return (
        <FormControl>
            <label htmlFor='profileLabel'>
                {translations.recommendationProfiles!.formProfileNameLabel}
            </label>
            <TextField
                fullWidth
                size='small'
                id='profileLabel'
                variant='outlined'
                name='profileLabel'
                value={values.label}
                onChange={async (event: any) => {
                    const label = sanitizeProfileName(event.target.value);
                    await setFieldValue('label', label);
                    if (profileEditorFormState.mode === 'create') {
                        await setFieldValue('tag', slug(label));
                    }
                    debouncedUpdateHeader(label);
                }}
                onKeyDown={() => setFieldTouched('label')}
                placeholder={translations.recommendationProfiles!.formProfileNamePlaceholder}
                error={!!(errors.label && touched.label) || false}
                helperText={
                    <>
                        <ErrorMessage name='label' />
                        {values.tag &&
                            <FieldText>
                                {translations.recommendationProfiles!.formTagLabel}: {values.tag}
                            </FieldText>
                        }
                    </>}
                data-automationtestid='form-profile-label-textfield'
            />
        </FormControl>
    );
};

export default DetailsProfileName;
