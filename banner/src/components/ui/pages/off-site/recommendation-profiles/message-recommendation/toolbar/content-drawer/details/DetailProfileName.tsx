import React, { useMemo } from 'react';
import debounce from 'lodash/debounce';
import { ErrorMessage, useFormikContext } from 'formik';
import TextField from '@/components/ui/common/elements/input/TextField';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setEditorHeaderValuesAction } from '@/store/email-recommendation-editor/action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { FieldText, FormControl } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/details/styles/DetailProfileName.style';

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

export const DetailProfileName: React.FC<{}> = () => {
    const { values, errors, touched, setFieldValue, setFieldTouched } = useFormikContext<FormData>();
    const { profileEditorFormState } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);
    const { translations } = useTranslation();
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
                {translations.marketingAutomation!.formProfileNameLabel}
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
                        await setFieldValue('tag', 'email-' + slug(label));
                    }
                    debouncedUpdateHeader(label);
                }}
                onKeyDown={() => setFieldTouched('label')}
                placeholder={translations.marketingAutomation!.formProfileNamePlaceholder}
                error={
                    !!(errors.label && touched.label) ||
                    false
                }
                helperText={
                    <>
                        <ErrorMessage name='label' />
                        {values.tag &&
                            <FieldText>
                                {translations.marketingAutomation!.formTagLabel}: {values.tag}
                            </FieldText>
                        }
                    </>}
                data-automationtestid='form-profile-label-textfield'
            />
        </FormControl>
    );
};
