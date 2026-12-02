import React, { useMemo } from 'react';
import { ErrorMessage, useFormikContext } from 'formik';
import { RootState, useAppSelector, useTranslation } from '@/store';
import { ProductCardTag } from '@/models/EmailRecommendationProfiles';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { getDisplayProductCardTags } from '@/store/email-recommendation-profiles/action';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import { TabDescription, FormControl, SubHeader } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/details/styles/DetailProductCardSettings.style';

const DetailProductCardSettings: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const { values, errors, touched, setFieldValue } = useFormikContext<FormData>();
    const { productCardTags } = useAppSelector((state: RootState) => state.emailRecommendationProfilesState);

    const memoisedProductCardTags = useMemo(() => {

        const displayProductCardTags = getDisplayProductCardTags( productCardTags, values.productCardTag );
        const globalProductCardTags = displayProductCardTags.filter(tag => tag.isGlobal === true);
        const websiteProductCardTags = displayProductCardTags.filter(tag => tag.isGlobal !== true);

        if (globalProductCardTags.length === 0 && websiteProductCardTags.length === 0) {
            return [
                <MenuItem key="no-templates" disabled>
                    {translations.marketingAutomation!.formTemplateNoTemplatesLabel}
                </MenuItem>
            ];
        }

        return [
            ...(globalProductCardTags && globalProductCardTags.length > 0
                ? [
                    <MenuItem key='global-title' disabled>
                        {translations.marketingAutomation!.formTemplateGlobalTemplateGroupLabel}
                    </MenuItem>,
                    ...globalProductCardTags
                        .sort((a, b) =>
                            a.displayLabel.localeCompare(b.displayLabel, undefined, { sensitivity: 'base' })
                        )
                        .map((tag: ProductCardTag) => (
                            <MenuItem key={tag.templateName} value={tag.templateName}>
                                {tag.displayLabel}
                            </MenuItem>
                        )),
                ] :
                []),

            ...(websiteProductCardTags && websiteProductCardTags?.length > 0
                ? (
                    [
                        <SubHeader key='sitespecific'>
                            <span>{translations.marketingAutomation!.formTemplateAthosCommerceTemplateGroupLabel}</span>
                        </SubHeader>,
                        ...websiteProductCardTags
                            .sort((a, b) =>
                                a.displayLabel.localeCompare(b.displayLabel, undefined, { sensitivity: 'base' })
                            ).map(
                                (tag: ProductCardTag) => {
                                    return (
                                        <MenuItem key={tag.templateName} value={tag.templateName}>
                                            {tag.displayLabel}
                                        </MenuItem>
                                    );

                                }
                            )
                    ]
                ) : []
            )];

    }, [productCardTags, values.productCardTag, translations]);

    return (
        <>
            <TabDescription>
                <Typography>
                    {translations.marketingAutomation!.formTemplateSettingsTabTitle}
                </Typography>
                <Typography>
                    {translations.marketingAutomation!.formTemplateSettingsTabDescription}
                </Typography>
            </TabDescription>

            <FormControl>
                <label htmlFor='productCardTag'>
                    {translations.marketingAutomation!.formProductCardLabel}
                </label>
                <StandardSelect
                    fullWidth
                    displayEmpty
                    size='small'
                    variant='outlined'
                    name='productCardTag'
                    className='display_empty'
                    value={values.productCardTag}
                    error={
                        !!(errors.productCardTag && touched.productCardTag) ||
                        false
                    }
                    onChange={(event: any) => {
                        setFieldValue('productCardTag', event.target.value);
                    }}
                    helperText={<ErrorMessage name='productCardTag' />}
                    data-automationtestid='form-profile-productCardTag-dropdown'
                >
                    {memoisedProductCardTags}
                </StandardSelect>
            </FormControl>
        </>
    );
};

export default DetailProductCardSettings;
