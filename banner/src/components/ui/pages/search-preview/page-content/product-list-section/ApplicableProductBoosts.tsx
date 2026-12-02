import React, { useState } from 'react';
import { parseHtmlString } from '@/utils/html';
import { Product } from '@/models/PreviewProducts';
import { useTranslation, useFields } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import { ContentBox, BoostBadge, SortText, ShowMore } from '@/components/ui/pages/search-preview/page-content/product-list-section/styles/ApplicableProductBoosts.style';

type BoostDisplayArray = Array<{ field: string, value: string | number, icon: React.ReactNode, bold: boolean }>;

export const ApplicableProductBoosts: React.FC<
    {
        product: Product,
        boosts: { field: string | number, direction?: string, operator?: string, operand?: string[] }[],
        boostMatchesMap: Record<string, Set<string>>
    }
> = (
    {
        product,
        boosts,
        boostMatchesMap
    }
) => {
        const { translations } = useTranslation();
        const { fieldMapByKeyId, beaconBoostFields, fieldMapByKeyName } = useFields();
        const [showAdditionalBoosts, shouldShowAdditionalBoosts] = useState(false);
        const boostDisplayArray: BoostDisplayArray = [];

        boosts.forEach((boost, index) => {
            const fieldId: number | undefined = typeof boost.field === 'number' ? boost.field : fieldMapByKeyName?.[boost.field];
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
                            value: boost.operator === '!=' ? `${translations.searchPreview!['operator-!=']} "${operand}" ${operand.length > 0 ? translations.searchPreview!.moreLabel : ''}` : productValues?.[0],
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
            <>
                {
                    React.Children.toArray((showAdditionalBoosts ? boostDisplayArray : boostDisplayArray.splice(0, 5)).map((boost) => {
                        return (
                            <ContentBox>
                                <SortText isBold={boost.bold}>
                                    <EllipsisTooltip>{boost.field}</EllipsisTooltip>: &nbsp;
                                    <EllipsisTooltip>{parseHtmlString(`${boost.value ?? ''}`, 'span')}</EllipsisTooltip>
                                </SortText>
                                {boost.icon}
                            </ContentBox>
                        );
                    }))
                }
                {boosts.length > 5
                    && <ShowMore
                        data-automationtestid='applicable-boosts-show-more'
                        onClick={() => shouldShowAdditionalBoosts(!showAdditionalBoosts)}
                    >
                        {showAdditionalBoosts
                            ? translations.searchPreview!.fieldShowLess
                            : translations.searchPreview!.fieldShowMore.replace('__count__', `${boosts.length - 5}`)
                        }
                    </ShowMore>}
            </>
        );
    };
