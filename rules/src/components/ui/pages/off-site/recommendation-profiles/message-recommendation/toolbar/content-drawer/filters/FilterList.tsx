import React from 'react';
import { useTranslation } from '@/store';
import { useFormikContext } from 'formik';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import NoDataBox from '@/components/ui/common/no-data-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { FormData } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/MessageRecommendationForm';
import FilterCard from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/filters/FilterCard';
import { NoteBox } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/filters/styles/FilterList.style';
import { NoDataContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/filters/styles/FilterCard.style';

const FilterList: React.FC = () => {
    const { translations } = useTranslation();
    const { values, setFieldValue, errors, touched, setTouched } = useFormikContext<FormData>();

    const handleAddFilter = async () => {
        const updatedRules = [...values.filter.rules, {
            'field': '',
            'operator': '=',
            'operand': []
        }];
        await setFieldValue('filter.rules', updatedRules);

        const currentTouchedRules = Array.isArray(touched.filter?.rules) ? touched.filter.rules : [];
        await setTouched({
            ...touched,
            filter: {
                ...touched.filter,
                rules: [...currentTouchedRules, {}],
            },
        }, false);
    };

    const hasInvalidFilterRules = values.filter.rules.some((_, i) =>
        touched.filter?.rules?.[i]?.field &&
        errors.filter?.rules?.[i]
    );

    return (
        <Box sx={{ mt: '32px' }}>
            {hasInvalidFilterRules && (
                <NoteBox>
                    <Typography>
                        {translations.marketingAutomation!.formFiltersTabIncompleteRulesNote}
                    </Typography>
                </NoteBox>
            )}
            {
                values.filter.rules.length > 0
                    ? (
                        values.filter.rules.map((rule, index) => (
                            <FilterCard key={`${index}-${rule.field}-${rule.operator}`} index={index} />
                        ))
                    ) : (
                        <NoDataContainer>
                            <NoDataBox text={translations.marketingAutomation!.formFiltersTabNoActiveFilters} />
                        </NoDataContainer>
                    )
            }
            <Button
                fullWidth
                size='small'
                variant='outlined'
                endIcon={<Icons.AddOutlined />}
                onClick={handleAddFilter}
                sx={{ marginTop: '8px' }}
            >
                {translations.marketingAutomation!.formFiltersTabAddFilterButtonLabel}
            </Button>

        </Box>
    );
};

export default FilterList;
