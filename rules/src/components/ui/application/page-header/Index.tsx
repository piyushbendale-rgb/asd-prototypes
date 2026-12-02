import { RootState, useAppSelector, usePage } from '@/store';
import Grid from '@/components/ui/common/elements/layout/Grid';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Breadcrumbs from '@/components/ui/application/page-header/Breadcrumbs';
import { SubscriptionStatusBanner } from '@/components/ui/application/page-header/SubscriptionStatusBanner';
import { Container, Content, Wrapper } from '@/components/ui/application/page-header/styles/Index.style';

const PageHeader = () => {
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
                </Wrapper>
            </Container>
        </Grid>
    );
};

export default PageHeader;
