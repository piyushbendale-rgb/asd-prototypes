import { ProductFilter } from '@/models/ProductFilter';
import { FeedFormatType } from '@/enums/feed-format-type';
import { RootState, useAppSelector, useFeeds } from '@/store';
import { feedFormatFeedTypes } from '@/components/ui/pages/data-connectors/data-sources/constants';
import ConnectorListItem from '@/components/ui/pages/data-connectors/data-sources/ConnectorListItem';
import { Container } from '@/components/ui/pages/data-connectors/data-sources/style/DataSourceList.style';
import SupplementalListItem from '@/components/ui/pages/data-connectors/data-sources/SupplementalListItem';

const DataSourcesList = () => {
    const { firstFeed } = useFeeds();
    const { productFilters } = useAppSelector((state: RootState) => state.productFiltersState);

    return (
        <Container>
            {feedFormatFeedTypes[firstFeed.format as FeedFormatType] && <ConnectorListItem />}
            {productFilters.find((record: ProductFilter) => record.class === 'ExternalFields') && <SupplementalListItem />}
        </Container>
    );
};

export default DataSourcesList;
