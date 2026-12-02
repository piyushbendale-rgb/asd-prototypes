import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Wrapper, NoPreviewAvailable } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/products/styles/NoPreview.style';

const NoPreview: React.FC<{}> = () => {
    const { translations } = useTranslation();

    return (
        <Wrapper>
            <NoPreviewAvailable>
                <Icons.InfoOutlined color={'disabled'} sx={{ transform: 'rotate(180deg)' }} />
                <Typography>
                    {translations.marketingAutomation!.noPreviewAvailableMessage}
                </Typography>
                <Typography>
                    {translations.marketingAutomation!.noPreviewAvailableDescription}
                </Typography>
            </NoPreviewAvailable>
        </Wrapper>
    );
};

export default NoPreview;

