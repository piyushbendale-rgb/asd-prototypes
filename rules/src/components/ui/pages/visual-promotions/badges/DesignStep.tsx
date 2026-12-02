import React, { useMemo } from 'react';
import theme from '@/components/theme';
import { slugify } from '@/utils/string';
import isUndefined from 'lodash/isUndefined';
import Icons from '@/components/ui/common/elements/Icons';
import { FormattedTemplate, Template } from '@/models/Badge';
import Box from '@/components/ui/common/elements/layout/Box';
import { ErrorMessage, FormikErrors, FormikTouched } from 'formik';
import { RootState, useAppSelector, useTranslation } from '@/store';
import TextField from '@/components/ui/common/elements/input/TextField';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import { FormData } from '@/components/ui/pages/visual-promotions/badges/BadgesForm';
import PropertyField from '@/components/ui/pages/visual-promotions/badges/PropertyField';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { BadgeStepDetailsContainer, MultiFieldContainer, FormControl, SubHeader } from '@/components/ui/pages/visual-promotions/badges/styles/DesignStep.style';

const DesignStep: React.FC<
    {
        values: FormData,
        errors: FormikErrors<FormData>,
        touched: FormikTouched<FormData>,
        setFieldValue: (
            _field: string,
            _value: any,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<FormData>>,
        setFieldTouched: (
            _field: string,
            _isTouched?: boolean,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<FormData>>,
    }
> = (
    {
        values,
        errors,
        touched,
        setFieldValue,
        setFieldTouched
    }
) => {
        const { translations } = useTranslation();
        const badgesState = useAppSelector((state: RootState) => state.badgesState);
        const { templates, formState, globalTemplates, siteTemplates, locations } = badgesState;
        const currentSelectedTemplate = templates?.find((t: FormattedTemplate) => t.id === values.templateId);
        const locationsAsPerSelectedTemplate = currentSelectedTemplate?.locations || [];
        const memoisedTemplates = useMemo(() => {
            return [
                <SubHeader key="global">
                    <span>{translations.badges!.badgesFormBadgeGlobalStylesHeader}</span>
                </SubHeader>,
                ...(globalTemplates
                    ? globalTemplates?.map(
                        (template: Template) => (
                            <MenuItem
                                key={template.id}
                                value={template.id}
                            >
                                {template.name}
                            </MenuItem>
                        ),
                    )
                    : [])
                , ...(siteTemplates && siteTemplates?.length > 0
                    ? (
                        [
                            <SubHeader key="sitespecific">
                                <span>{translations.badges!.badgesFormBadgeCustomStylesHeader}</span>
                            </SubHeader>,
                            ...siteTemplates.map(
                                (template: Template) => (
                                    <MenuItem
                                        key={template.id}
                                        value={template.id}
                                    >
                                        {template.name}
                                    </MenuItem>
                                ),
                            )
                        ]
                    )
                    : []
                )];
        }, [siteTemplates, globalTemplates, translations]);

        return (
            <>
                <BadgeStepDetailsContainer>
                    <Typography>
                        {translations.badges!.badgesFormBadgeDesignDescription}
                    </Typography>
                </BadgeStepDetailsContainer>
                <Box>
                    <FormControl sx={{ p: '0 32px' }}>
                        <label htmlFor="badgeName">
                            {translations.badges!.badgesFormBadgeName}
                        </label>
                        <TextField
                            id="badgeName"
                            name="badgeName"
                            size="small"
                            value={values.name}
                            onChange={async (event: any) => {
                                const name = event.target.value;
                                await setFieldValue('name', name);
                                if (formState.formType === 'create') {
                                    setFieldValue('tag', slugify(name.trim()));
                                }
                            }}
                            onKeyDown={() => setFieldTouched('name')}
                            placeholder={translations.badges!.badgesFormBadgeNamePlaceholder}
                            fullWidth
                            variant="outlined"
                            error={
                                !!(errors.name && touched.name) ||
                                false
                            }
                            helperText={
                                <>
                                    {values.tag &&
                                        <Typography sx={{ fontSize: '12px', color: theme.palette.greyColor.main }}>
                                            {translations.badges!.badgesFormBadgeTag}: {values.tag}
                                        </Typography>
                                    }
                                    <ErrorMessage name="name" />
                                </>}
                            data-automationtestid='form-badge-name-textfield'
                        />
                    </FormControl>
                </Box>
                <MultiFieldContainer>
                    <FormControl>
                        <label htmlFor='templateId'>
                            {translations.badges!.badgesFormBadgeStyle}
                        </label>
                        <StandardSelect
                            displayEmpty
                            name='templateId'
                            fullWidth
                            size="small"
                            className='display_empty'
                            variant="outlined"
                            renderValue={() => {
                                if (values.templateId < 0) {
                                    return <Typography sx={{ fontSize: '14px', color: theme.palette.greyColor.main }}>
                                        {translations.badges!.badgesFormBadgeStylePlaceholder}
                                    </Typography>;
                                }

                                return templates?.find(t => t.id === values.templateId)?.name;
                            }}
                            value={templates?.find(t => t.id === values.templateId)?.id || ''}
                            error={
                                !!(errors.templateId && touched.templateId) ||
                                false
                            }
                            onChange={async (event: any) => {
                                if (isUndefined(event.target.value)) return;
                                await setFieldValue('templateId', event.target.value);
                                const newTemplate = templates?.find((t: FormattedTemplate) => t.id === event.target.value);
                                const properties = newTemplate?.properties?.reduce((acc, p) => ({ ...acc, [p.name]: p.defaultValue }), {}) || {};
                                await setFieldValue('properties', properties);
                                await setFieldValue('location', '');
                                if (!newTemplate?.labelConfig.enabled) {
                                    await setFieldValue('labelType', '');
                                    await setFieldValue('labelValue', '');
                                } else {
                                    await setFieldValue('labelType', 'text');
                                }
                            }}
                            helperText={<ErrorMessage name="templateId" />}
                            data-automationtestid='form-badge-template-dropdown'
                        >
                            {memoisedTemplates}
                        </StandardSelect>
                    </FormControl>
                    <FormControl>
                        <label htmlFor={'location'}>
                            {translations.badges!.badgesFormBadgePosition}
                        </label>
                        <StandardSelect
                            IconComponent={Icons.GridOn}
                            displayEmpty
                            name='location'
                            fullWidth
                            size="small"
                            disabled={values.templateId < 0}
                            className='display_empty'
                            variant="outlined"
                            renderValue={() => {
                                if (!values.location) {
                                    return <Typography sx={{ fontSize: '14px', color: theme.palette.greyColor.main }}>
                                        {translations.badges!.badgesFormBadgePositionPlaceholder}
                                    </Typography>;
                                }

                                return locations?.find(l => l.value === values.location)?.label || '';
                            }}
                            value={values.location === '' ? '' : ''}
                            error={
                                !!(errors.location && touched.location) ||
                                false
                            }
                            onChange={(event: any) => {
                                setFieldValue('location', event.target.value);
                            }}
                            helperText={<ErrorMessage name="location" />}
                            data-automationtestid='form-badge-location-dropdown'
                        >
                            {locationsAsPerSelectedTemplate?.map(
                                (location: { label: string, value: string }) => (
                                    <MenuItem
                                        key={location.value}
                                        value={location.value}
                                    >
                                        {location.label}
                                    </MenuItem>
                                ),
                            )}
                        </StandardSelect>
                    </FormControl>
                </MultiFieldContainer>
                <Box sx={{ paddingBottom: '8px' }}>
                    <MultiFieldContainer>
                        {
                            currentSelectedTemplate?.properties?.map(p => (
                                <PropertyField
                                    key={p.name}
                                    fieldName={`properties.${p.name}`}
                                    label={p.label}
                                    placeholder={p.label}
                                    value={values.properties[p.name as keyof typeof errors.properties] ?? ''}
                                    type={p.type ?? ''}
                                    error={!!(errors.properties?.[p.name as keyof typeof errors.properties] &&
                                        touched.properties?.[p.name as keyof typeof errors.properties])}
                                    handleFieldTouched={setFieldTouched}
                                    handleChange={(...args) => {
                                        setFieldValue(...args);
                                    }}
                                    options={p.options}
                                />
                            ))
                        }
                    </MultiFieldContainer>
                </Box >
            </>
        );
    };

export default DesignStep;
