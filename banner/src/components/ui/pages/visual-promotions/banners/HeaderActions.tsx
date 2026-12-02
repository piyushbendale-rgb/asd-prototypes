import React from 'react';
import { MAX_BANNERS } from '@/store/banners/slice';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { RootState, useAppSelector, useTranslation } from '@/store';
import useOpenBanner from '@/components/ui/pages/visual-promotions/banners/useOpenBanner';
import { KnowledgeBaseLink } from '@/components/ui/pages/visual-promotions/banners/styles/HeaderActions.style';

// Beside the page title: the knowledge base article, then Add New Banner (off at the 50-banner limit).
const HeaderActions: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const t = translations.banners!;
    const { banners, isLoading } = useAppSelector((state: RootState) => state.bannersState);
    const openBanner = useOpenBanner();

    return (
        <>
            <KnowledgeBaseLink>
                <Link
                    href={t.knowledgeBaseLink}
                    target='_blank'
                    label={t.knowledgeBaseLinkText}
                    showIcon={true}
                    data-automationtestid='knowledgebase-link'
                />
            </KnowledgeBaseLink>
            <Button
                disabled={isLoading || banners.length >= MAX_BANNERS}
                startIcon={<Icons.Add />}
                variant="contained"
                onClick={() => openBanner(null, 'create')}
                data-automationtestid='addbutton'
            >
                {t.addBannerButtonLabel}
            </Button>
        </>
    );
};

export default HeaderActions;
