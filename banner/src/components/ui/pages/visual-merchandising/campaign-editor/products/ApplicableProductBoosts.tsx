import React, { useState } from 'react';
import { Product } from '@/models/SearchProducts';
import { useTranslation, useFields } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { Table, TableBody, TableCell } from '@mui/material';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { BoostBadge, BoostField, BoostTitle, BoostValue, BoostWrapper, ShowMore, TableRow } from '@/components/ui/pages/visual-merchandising/campaign-editor/products/styles/ApplicableProductBoosts.style';

type BoostDisplayArray = Array<{ field: string, value: string | number, icon: React.ReactNode, bold: boolean }>;

export const ApplicableProductBoosts: React.FC<
    {
        product: Product,
        isPinned: boolean,
        boosts: { field: string | number, direction: string, operator?: string, operand?: string[] }[]
    }
> = (
    {
        product,
        isPinned,
        boosts
    }
) => {
        const { translations } = useTranslation();
        const { fieldMapByKeyId, beaconBoostFields, fieldMapByKeyName } = useFields();
        const boostMatchesMap = useSyncExternalWindowStore('campaign-boostMatchesMap');
        const [showAdditionalBoosts, shouldShowAdditionalBoosts] = useState(false);
        const boostDisplayArray: BoostDisplayArray = [];

        boosts.forEach((boost, index) => {
            const fieldId: number | undefined = fieldMapByKeyName?.[boost.field];
            if (fieldId) {
                const fieldObj = fieldMapByKeyId[fieldId];
                const operand = Array.isArray(boost.operand) ? boost.operand : [boost.operand];
                const productValues: string[] = Array.isArray(product[fieldObj.key]) ? product[fieldObj.key] : [product[fieldObj.key]];

                switch (boost.operator) {
                    case '=':
                    case '!=':
                    case '<':
                    case '>':
                    case 'contains':
                        const appliedBoost = boostMatchesMap[JSON.stringify({
                            field: boost.field,
                            operator: boost.operator,
                            operand: operand
                        })];
                        const showBold = Boolean(appliedBoost?.has(product.groupId));

                        boostDisplayArray.push({
                            bold: showBold,
                            field: fieldObj.displayName || fieldObj.name,
                            value: boost.operator === '!=' ? `${translations.campaignEditor!['boostsottoption-option-isNotEqual']} "${operand}" ${operand.length > 0 ? translations.campaignEditor!.moreLabel : ''}` : productValues?.[0],
                            icon: <BoostBadge isBold={showBold} isBeaconBoostRule={beaconBoostFields.includes(fieldId)}>{index + 1}</BoostBadge>
                        });
                        break;
                    default:
                        boostDisplayArray.push({
                            bold: productValues.length > 0,
                            field: fieldObj.displayName || fieldObj.name,
                            value: productValues?.[0],
                            icon: boost.direction === 'desc'
                                ? <Icons.OutlineSortDown />
                                : <Icons.OutlineSortUp />
                        });
                }
            }
        });

        return (
            <BoostWrapper>
                <BoostTitle>
                    {translations.campaignEditor!.productBoostsLabel}
                    {
                        isPinned
                        && <Tooltip title={translations.campaignEditor!.boostProductTooltip} placement='top'>
                            <Icons.ErrorOutlineOutlined sx={{ fontSize: '15px', mx: '4px' }} />
                        </Tooltip>
                    }
                </BoostTitle>
                <Table sx={{ my: 1 }}>
                    <TableBody>
                        {
                            React.Children.toArray((showAdditionalBoosts ? boostDisplayArray : boostDisplayArray.slice(0, 5)).map((boost) => {
                                return (
                                    <TableRow>
                                        <TableCell align='left'>
                                            <BoostField isBold={boost.bold}>
                                                <EllipsisTooltip>{boost.field}</EllipsisTooltip>
                                            </BoostField>
                                        </TableCell>
                                        <TableCell align='left'>
                                            <BoostValue isBold={boost.bold}>
                                                <EllipsisTooltip>{boost.value}</EllipsisTooltip>
                                            </BoostValue>
                                        </TableCell>
                                        <TableCell>{boost.icon}</TableCell>
                                    </TableRow>
                                );
                            }))
                        }
                    </TableBody>
                </Table>
                {boostDisplayArray.length > 5
                    && <ShowMore
                        data-automationtestid='applicable-product-boosts-show-more'
                        onClick={() => shouldShowAdditionalBoosts(!showAdditionalBoosts)}
                    >
                        {showAdditionalBoosts
                            ? translations.campaignEditor!.productBoostsShowLess
                            : translations.campaignEditor!.productBoostsShowMore}
                    </ShowMore>}
            </BoostWrapper>
        );
    };
