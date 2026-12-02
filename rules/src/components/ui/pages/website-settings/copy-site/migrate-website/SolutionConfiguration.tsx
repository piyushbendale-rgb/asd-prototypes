import React, { ChangeEvent } from 'react';
import { FormikErrors, FormikTouched } from 'formik';
import { CopyWebsiteOption } from '@/enums/copy-site-search';
import { StartSiteCopyRequestSchema } from '@/dto/site-copy';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import Checkbox from '@/components/ui/common/elements/input/Checkbox/Index';
import { COPY_WEBSITE_SECTIONS, MANDATORY_COPY_OPTIONS } from '@/components/ui/pages/website-settings/copy-site/migrate-website/constants';
import { Container, TitleBox, WebsiteInfo, CardTitle, SubSection, FieldBox, FieldBoxLabel, MandatoryTypo } from '@/components/ui/pages/website-settings/copy-site/migrate-website/style/SolutionConfiguration.style';

const SolutionConfiguration: React.FC<
    {
        values: StartSiteCopyRequestSchema;
        errors: FormikErrors<StartSiteCopyRequestSchema>;
        touched: FormikTouched<StartSiteCopyRequestSchema>;
        handleChange: (_event: ChangeEvent<HTMLInputElement>) => void;
        setFieldValue: (
            _field: string,
            _value: any,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<StartSiteCopyRequestSchema>>;
        setFieldTouched: (
            _field: string,
            _isTouched?: boolean,
            _shouldValidate?: boolean
        ) => Promise<void | FormikErrors<StartSiteCopyRequestSchema>>;
    }
> = (
    {
        values,
        setFieldValue
    }
) => {
        const { translations } = useTranslation();
        const { isCreateNewWebsite } = useAppSelector((state: RootState) => state.copySiteState);
        const isSectionFullySelected = (sectionOptions: CopyWebsiteOption[], selected: CopyWebsiteOption[]) => sectionOptions.every(opt => selected.includes(opt));
        const toggleSectionSelection = (sectionOptions: CopyWebsiteOption[], selected: CopyWebsiteOption[]) => {
            const allSelected = isSectionFullySelected(sectionOptions, selected);
            return allSelected
                ? selected.filter(opt => !sectionOptions.includes(opt))
                : Array.from(new Set([...selected, ...sectionOptions]));
        };
        const getSelectedCount = (sectionOptions: CopyWebsiteOption[], selected: CopyWebsiteOption[]) => sectionOptions.filter(opt => selected.includes(opt)).length;
        
        return (
            <Container>
                <TitleBox>
                    <Typography>{translations.copySite!.solutionConfigTitle}</Typography>
                    <Typography>{translations.copySite!.solutionConfigTitle}</Typography>
                </TitleBox>

                {COPY_WEBSITE_SECTIONS.map(section => {
                    const selectedCount = getSelectedCount(
                        section.options,
                        values.copyFeatures
                    );
                    const totalCount = section.options.length;
                    const sectionSelected = selectedCount === totalCount && totalCount > 0;

                    return (
                        <WebsiteInfo key={section.category}>
                            <CardTitle>
                                <Box>
                                    <Typography>
                                        {translations.copySite![`copyWebsiteOptionCategoryName-${section.category as keyof typeof translations.copySite}`]}
                                    </Typography>
                                    <Typography>
                                        {translations.copySite!.copyWebsiteOptionItemCount
                                            .replace('__selectedCount__', String(selectedCount))
                                            .replace('__totalCount__', String(totalCount))}
                                    </Typography>
                                </Box>

                                <Typography
                                    sx={{ cursor: 'pointer' }}
                                    onClick={() => {
                                        const toggled = toggleSectionSelection(
                                            section.options,
                                            values.copyFeatures
                                        );
                                        setFieldValue(
                                            'copyFeatures',
                                            isCreateNewWebsite
                                                ? Array.from(new Set([...toggled, ...MANDATORY_COPY_OPTIONS]))
                                                : toggled
                                        );
                                    }}
                                >
                                    {sectionSelected
                                        ? translations.copySite!.solutionConfigDeselectAll
                                        : translations.copySite!.solutionConfigSelectAll}
                                </Typography>
                            </CardTitle>

                            <SubSection>
                                {section.options.map(option => {
                                    const isRequired = isCreateNewWebsite && MANDATORY_COPY_OPTIONS.includes(option);
                                    const checked = isCreateNewWebsite
                                        ? MANDATORY_COPY_OPTIONS.includes(option) || values.copyFeatures.includes(option)
                                        : values.copyFeatures.includes(option);
                                    const isDisabled = option === CopyWebsiteOption.ALL_CAMPAIGNS;

                                    return (
                                        <FieldBox
                                            key={option}
                                            checked={checked}
                                            sx={{
                                                pointerEvents: isRequired || isDisabled
                                                    ? 'none'
                                                    : 'auto',
                                                opacity: isRequired || isDisabled ? 0.6 : 1,
                                            }}
                                            onClick={() => {
                                                if (isRequired || isDisabled) return;
                                                const updated = checked
                                                    ? values.copyFeatures.filter(
                                                        v => v !== option
                                                    )
                                                    : [
                                                        ...values.copyFeatures,
                                                        option,
                                                    ];
                                                setFieldValue('copyFeatures', updated);
                                            }}
                                        >
                                            <Checkbox
                                                checked={checked}
                                                disabled={isRequired}
                                            />
                                            <Tooltip
                                                title={isDisabled ? translations.copySite!.migrateWebsiteCardDisableTooltip : ''}
                                                disableHoverListener={!isDisabled}
                                            >
                                                <Box sx={{ width: '100%' }}>
                                                    <FieldBoxLabel>
                                                        {translations.copySite![`copyWebsiteOption-${option as keyof typeof translations.copySite}`]}
                                                        {isRequired
                                                            && <MandatoryTypo>
                                                                {translations.copySite!.mandatoryFieldLabel}
                                                            </MandatoryTypo>
                                                        }
                                                    </FieldBoxLabel>
                                                </Box>
                                            </Tooltip>
                                        </FieldBox>
                                    );
                                })}
                            </SubSection>
                        </WebsiteInfo>
                    );
                })}
            </Container>
        );
    };

export default SolutionConfiguration;
