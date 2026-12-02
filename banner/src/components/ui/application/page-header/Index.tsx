// PROTOTYPE: modified from management-console@01ecf895d — optional `actions` shown on the right of the page title
// (the Banners page puts its knowledge base link and Add New Banner there). Without `actions` it renders as before.
import React from 'react';
import { RootState, useAppSelector, usePage } from '@/store';
import Grid from '@/components/ui/common/elements/layout/Grid';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Breadcrumbs from '@/components/ui/application/page-header/Breadcrumbs';
import { SubscriptionStatusBanner } from '@/components/ui/application/page-header/SubscriptionStatusBanner';
import { Actions, Container, Content, Wrapper } from '@/components/ui/application/page-header/styles/Index.style';

const PageHeader: React.FC<{ actions?: React.ReactNode }> = ({ actions }) => {
    const { page, breadcrumbs } = usePage();
    const { authUser } = useAppSelector((state: RootState) => state.authState);

    return (
        <Grid sx={{ width: '100%' }}>
            <SubscriptionStatusBanner />
            <Container data-automationtestid="page-header">
                {['ACTIVE', 'LOADING'].includes(breadcrumbs.state) && <Breadcrumbs />}
                <Wrapper>
                    <Content>
                        <Typography data-automationtestid='page-headerName'>
                            {
                                page.header
                                    ? (page.activeMainNavigationPath === '/'
                                        ? page.header.replace('__userName__', authUser?.firstName ?? '')
                                        : page.header)
                                    : ''
                            }
                        </Typography>
                        <Typography data-automationtestid='page-subHeaderName'>
                            {page.subHeader}
                        </Typography>
                    </Content>
                    {actions && <Actions>{actions}</Actions>}
                </Wrapper>
            </Container>
        </Grid>
    );
};

export default PageHeader;
