import { RootState, useAppSelector } from '@/store';
import { ExternalConnectorTypes } from '@/enums/external-connector-types';
import YotpoListItem from '@/components/ui/pages/data-connectors/external-authorizations/YotpoListItem';
import KlaviyoListItem from '@/components/ui/pages/data-connectors/external-authorizations/KlaviyoListItem';
import AttentiveListItem from '@/components/ui/pages/data-connectors/external-authorizations/AttentiveListItem';
import DotDigitalListItem from '@/components/ui/pages/data-connectors/external-authorizations//DotDigitalListItem';
import GoogleAnalyticsListItem from '@/components/ui/pages/data-connectors/external-authorizations/GoogleAnalyticsListItem';
import { Container } from '@/components/ui/pages/data-connectors/external-authorizations/style/ExternalAuthorizationList.style';

const DataSourcesList = () => {
    const { providers } = useAppSelector((state: RootState) => state.externalAuthorizationsState);

    return (
        <Container>
            {providers?.[ExternalConnectorTypes.YOTPO] && <YotpoListItem />}
            {providers?.[ExternalConnectorTypes.DOTDIGITAL] && <DotDigitalListItem />}
            {providers?.[ExternalConnectorTypes.KLAVIYO] && <KlaviyoListItem />}
            {providers?.[ExternalConnectorTypes.GOOGLE_ANALYTICS] && <GoogleAnalyticsListItem />}
            {providers?.[ExternalConnectorTypes.ATTENTIVE] && <AttentiveListItem />}
        </Container>
    );
};

export default DataSourcesList;
