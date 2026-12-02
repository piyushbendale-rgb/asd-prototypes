import React from 'react';
import { useRouter } from 'next/router';
import Box from '@/components/ui/common/elements/layout/Box';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Content from '@/components/ui/pages/search-preview/facet-drawer/Content';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { toggleFacetDrawerAction, setSelectedFacetsAction } from '@/store/search-preview/action';
import { Drawer, Header, Footer } from '@/components/ui/pages/search-preview/facet-drawer/styles/Index.style';

const FacetDrawer = () => {
    const router = useRouter();
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { facetDrawerOpen, selectedFacets } = useAppSelector((state: RootState) => state.searchPreviewState);
    const toggleDrawer = () => appDispatch(toggleFacetDrawerAction(false));

    const clearAllFacets = () => {
        const newQuery = Object.keys(router.query).reduce((acc, key) => {
            if (!key.startsWith('filter.')) acc[key] = router.query[key];
            return acc;
        }, {} as Record<string, any>);

        newQuery.page = 1;

        router.push({ pathname: router.pathname, query: newQuery }, undefined, { shallow: true });

        appDispatch(setSelectedFacetsAction({}));
    };

    return (
        <Box>
            <Drawer
                anchor='right'
                open={facetDrawerOpen}
                onClose={toggleDrawer}
                variant='temporary'
            >
                <Header>
                    <Typography>{translations.searchPreview!.facetsDrawerTitle}</Typography>
                    <IconButton
                        icon={'Close'}
                        onClick={toggleDrawer}
                    />
                </Header>
                <Content />
                <Footer>
                    <Button
                        variant="contained"
                        onClick={toggleDrawer}
                    >
                        {translations.searchPreview!.facetsFooterButtonLabel}
                    </Button>
                    <Button
                        variant="outlined"
                        onClick={clearAllFacets}
                        disabled={Object.keys(selectedFacets).length === 0}
                    >
                        {translations.searchPreview!.clearAllLabel}
                    </Button>
                </Footer>
            </Drawer>
        </Box>
    );
};

export default FacetDrawer;
