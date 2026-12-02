import { useEffect } from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import useSyncExternalWindowStore from '@/hooks/useSyncExternalWindowStore';
import { fetchExampleProductListAction } from '@/store/campaign-search-products/action';
import { Text, Example, Container } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/products/styles/ExampleProducts.style';

const ExampleProducts = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const exampleProductList = useSyncExternalWindowStore('campaign-exampleProductList');

    useEffect(() => {
        if ((exampleProductList?.results?.length || 0) === 0) {
            appDispatch(fetchExampleProductListAction({ resultsPerPage: 5 }, { fields: ['id', 'uid', 'sku'] }));
        }
    }, [appDispatch, exampleProductList]);

    return (
        <Container>
            <Text>
                {translations.campaignEditor!.bulkImportIDDescription}
            </Text>
            <br></br>
            <Example>
                {translations.campaignEditor!.examples}
            </Example>
            <Example>
                {exampleProductList?.results.map(result => result.uid).join(', ') || ''}
            </Example>
            <br></br>
            <Text>
                {translations.campaignEditor!.bulkImportSKUDescription}
            </Text>
            <br></br>
            <Example>
                {translations.campaignEditor!.examples}
            </Example>
            <Example>
                {exampleProductList?.results.map(result => result.sku).join(', ') || ''}
            </Example>
        </Container>
    );
};

export default ExampleProducts;
