import React from 'react';
import { CircularProgress } from '@mui/material';
import { useAppSelector, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { TypoContainer, Loader } from '@/components/ui/pages/personalization-settings/rules-settings/GlobalRules/styles/MatchingProductsInfo.style';

const formatNumber = (num: number, totalProductsCount: number) => {
    let numStr = num.toString();
    if (num > 1000000) {
        numStr = (num / 1000000).toFixed(2) + 'M';
    }
    if (num >= 1000) {
        numStr = (num / 1000).toFixed(2) + 'K';
    }
    return numStr + (totalProductsCount > 10000 ? '+' : '');
};

const getPercentageValue = (matchedProducts: number, totalProducts: number) => {
    if (matchedProducts === 0) return { stringValue: '', percentage: 0 };
    const percentage = (matchedProducts / totalProducts) * 100;
    const roundedValue = Math.round(percentage * 10) / 10;
    const percentageString = roundedValue <= 1 ? '< 1%' : `${roundedValue}%`;
    const suffix = totalProducts > 10000 ? '+' : '';
    return { stringValue: ` (${percentageString}${suffix})`, percentage: roundedValue };
};

const MatchingProductsInfo: React.FC<
    {
        activeTabIndex?: number
    }
> = (
    {
        activeTabIndex
    }
) => {
        const { totalProductsCount, matchingProductsCount, isSearchingMatchingProducts } = useAppSelector((state) => state.personalizationSettingsProductListState);
        const { translations } = useTranslation();

        return (
            <Box>
                {isSearchingMatchingProducts
                    ? <Loader>
                        <CircularProgress size={14} />
                        <Typography>
                            {translations.personalizationSettings!.globalRulesMatchingLoadingLabel}
                        </Typography>
                    </Loader>
                    : matchingProductsCount !== null && totalProductsCount !== null ?
                        <TypoContainer percentvalue={getPercentageValue(matchingProductsCount, totalProductsCount).percentage}>
                            <Typography>
                                {translations.personalizationSettings!.globalRulesMatchingProductsLabel}: {formatNumber(matchingProductsCount, totalProductsCount)}{getPercentageValue(matchingProductsCount, totalProductsCount).stringValue}.
                            </Typography>
                            <Typography>
                                {translations.personalizationSettings!.globalRulesTotalProductsLabel}: {formatNumber(totalProductsCount, totalProductsCount)}
                            </Typography>
                        </TypoContainer>
                        : <TypoContainer percentvalue={0}>
                            <Tooltip
                                placement='bottom'
                                title={activeTabIndex === 0
                                    ? translations.personalizationSettings!.tooltipRulesAndSettingBasicRuleCondition
                                    : translations.personalizationSettings!.tooltipRulesAndSettingAdvancedCondition
                                }
                            >
                                <Icons.InfoOutlined sx={{ fontSize: '16px' }} />
                            </Tooltip>
                            <Typography>
                                {translations.personalizationSettings!.globalRulesMatchingLoadingLabel}
                            </Typography>
                        </TypoContainer>
                }
            </Box>
        );
    };

export default MatchingProductsInfo;
