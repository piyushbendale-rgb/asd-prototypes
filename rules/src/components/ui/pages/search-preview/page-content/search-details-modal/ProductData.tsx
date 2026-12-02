import moment from 'moment-timezone';
import React, { useState } from 'react';
import { parseHtmlString } from '@/utils/html';
import { Product } from '@/models/PreviewProducts';
import { FieldSourceType } from '@/enums/field-source-type';
import Box from '@/components/ui/common/elements/layout/Box';
import DataTable from '@/components/ui/common/data-table/Index';
import { useAppSelector, RootState, useTranslation, useFields } from '@/store';
import { ViewMore, Wrapper } from '@/components/ui/pages/search-preview/page-content/search-details-modal/styles/Index.style';

const ProductData = () => {
    const { translations } = useTranslation();
    const { selectedProduct } = useAppSelector((state: RootState) => state.searchPreviewState);
    const { fieldMapByKeyId, fieldMapByKeyName } = useFields();

    const [expandedRows, setExpandedRows] = useState<{ [key: number]: boolean }>({});

    const toggleExpand = (index: number) => {
        setExpandedRows(prevState => ({
            ...prevState,
            [index]: !prevState[index],
        }));
    };

    const CHARACTER_LIMIT = 250;

    const columns = [
        {
            header: translations.searchPreview!.productTabField,
            accessorKey: 'field',
            size: 100,
        },
        {
            header: translations.searchPreview!.productTabValue,
            accessorKey: 'value',
            size: 300,
        },
    ];

    const enrichedProduct = {
        [translations.searchPreview!.lastUpdatedAtLabel]: moment(selectedProduct?.explain?.originTimestamp).local().format('M/D/YYYY [at] h:mm A'),
        ...selectedProduct,
    } as Product;

    const rows = Object.keys(enrichedProduct ?? {})
        ?.filter(key => !['explanation', 'explain'].includes(key) && fieldMapByKeyId?.[fieldMapByKeyName?.[key]]?.fieldSource !== FieldSourceType.BEACON_BOOST)
        ?.map((key, index) => {
            const textContent = JSON.stringify(enrichedProduct?.[key]);
            const isLongText = textContent.length > CHARACTER_LIMIT;
            const displayedText = expandedRows[index] ? textContent : textContent.substring(0, CHARACTER_LIMIT);
            return {
                field: key,
                value: (
                    <Box sx={{ pt: '5px' }}>
                        {parseHtmlString(displayedText)}
                        {isLongText && (
                            <ViewMore onClick={() => toggleExpand(index)} >
                                {expandedRows[index]
                                    ? translations.searchPreview!.showLessLabel
                                    : translations.searchPreview!.showMoreLabel}
                            </ViewMore>
                        )}
                    </Box>
                )
            };
        });

    return (
        <Wrapper>
            <DataTable
                data={rows}
                columns={columns}
                enablePagination={false}
                enableStickyHeader={false}
                tooltipTranslations={translations.application!.dataTable}
            />
        </Wrapper>
    );
};

export default ProductData;
