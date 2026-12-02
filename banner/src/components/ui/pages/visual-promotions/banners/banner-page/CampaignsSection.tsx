import React, { useEffect, useMemo, useState } from 'react';
import { getList } from '@/services/api/campaigns';
import { BannerCampaignUsage } from '@/models/Banner';
import Icons from '@/components/ui/common/elements/Icons';
import TextField from '@/components/ui/common/elements/input/TextField';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { handleErrorAction } from '@/store/responseHandling/action';
import Autocomplete from '@/components/ui/common/elements/input/Autocomplete/Index';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { useAppDispatch, useSelectedWebsite, useTranslation } from '@/store';
// The action dialog's own frame, so the field isn't wrapped in its confirmation <p>.
import ActionDialog from '@/components/ui/common/action-dialog/styles/Index.style';
import { SectionProps } from '@/components/ui/pages/visual-promotions/banners/banner-page/types';
import { FormControl, HelpText } from '@/components/ui/pages/visual-promotions/banners/styles/BannerForm.style';
import {
    AttachFields, CampaignName, CampaignRow, CampaignsEmpty, CampaignsFooter, Card, CardHead, CardSubtitle, CardTitle
} from '@/components/ui/pages/visual-promotions/banners/banner-page/styles/BannerPage.style';

type CampaignOption = { id: number; label: string };

// The campaigns this banner is attached to. Each shows it in the one placement chosen under Where It Fits, so a row
// is just the campaign and a remove button. Attach to Campaign picks a campaign it isn't in yet. Saved with the banner.
const CampaignsSection: React.FC<SectionProps> = (
    {
        values,
        setFieldValue
    }
) => {
    const appDispatch = useAppDispatch();
    const selectedWebsite = useSelectedWebsite();
    const { translations } = useTranslation();
    const t = translations.banners!;
    const [campaigns, setCampaigns] = useState<Array<CampaignOption>>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isAttaching, setIsAttaching] = useState<boolean>(false);
    const [picked, setPicked] = useState<CampaignOption | null>(null);
    const placement = values.placements[0] ?? null;

    useEffect(() => {
        if (!selectedWebsite.siteId) return;
        let active = true;
        setIsLoading(true);
        getList(selectedWebsite.siteId)
            .then((response) => {
                if (!active) return;
                setCampaigns(response.data.merchandisingCampaigns.map((c) => ({ id: Number(c.id), label: c.title })));
            })
            .catch((error) => appDispatch(handleErrorAction({ error, showSnackbar: true })))
            .finally(() => active && setIsLoading(false));
        return () => {
            active = false;
        };
    }, [appDispatch, selectedWebsite.siteId]);

    // Campaigns the banner isn't in yet.
    const available = useMemo(
        () => campaigns.filter((c) => !values.campaigns.some((attached) => attached.id === c.id)),
        [campaigns, values.campaigns]
    );

    const openAttach = () => {
        setPicked(null);
        setIsAttaching(true);
    };

    const attach = () => {
        if (!picked || !placement) return;
        const added: BannerCampaignUsage = { id: picked.id, title: picked.label, placement };
        setFieldValue('campaigns', [...values.campaigns, added]);
        setIsAttaching(false);
    };

    const detach = (index: number) =>
        setFieldValue('campaigns', values.campaigns.filter((_c, i) => i !== index));

    return (
        <Card data-automationtestid='banner-campaigns'>
            <CardHead>
                <CardTitle>{t.formCampaignsTitle}</CardTitle>
                <CardSubtitle>
                    {placement
                        ? t.formCampaignsSubtitle.replace('__placement__', t[`placement-${placement}`])
                        : t.formCampaignsSubtitleNoPlacement}
                </CardSubtitle>
            </CardHead>

            {values.campaigns.length === 0 && <CampaignsEmpty>{t.formCampaignsNone}</CampaignsEmpty>}
            {values.campaigns.map((campaign, index) => (
                <CampaignRow key={campaign.id} data-automationtestid={`banner-campaign-${campaign.id}`}>
                    <CampaignName title={campaign.title}>{campaign.title}</CampaignName>
                    <Tooltip title={t.formCampaignsRemove}>
                        <IconButton
                            size='small'
                            sx={{ mt: '4px' }}
                            aria-label={t.formCampaignsRemoveAria.replace('__campaign__', campaign.title)}
                            onClick={() => detach(index)}
                            data-automationtestid='banner-campaign-remove'
                        >
                            <Icons.Close />
                        </IconButton>
                    </Tooltip>
                </CampaignRow>
            ))}

            <CampaignsFooter>
                <Button
                    variant='outlined'
                    startIcon={<Icons.Add />}
                    disabled={!placement || isLoading || available.length === 0}
                    onClick={openAttach}
                    data-automationtestid='banner-campaign-attach'
                >
                    {t.formCampaignsAttach}
                </Button>
                {!placement && <HelpText>{t.formCampaignsNeedsPlacement}</HelpText>}
                {placement && !isLoading && available.length === 0 && <HelpText>{t.formCampaignsAllAttached}</HelpText>}
            </CampaignsFooter>

            <ActionDialog
                open={isAttaching}
                onClose={() => setIsAttaching(false)}
                onDisagree={() => setIsAttaching(false)}
                onAgree={attach}
                loading={false}
                disabled={!picked}
                title={t.formCampaignsAttachTitle}
                agreeText={t.formCampaignsAttachAgree}
                disagreeText={t.formCancelLabel}
            >
                <AttachFields>
                    <FormControl>
                        <label htmlFor='attachCampaign'>{t.formCampaignsCampaignLabel}</label>
                        <Autocomplete
                            id='attachCampaign'
                            size='small'
                            disableVirtualization
                            options={available}
                            value={picked}
                            isOptionEqualToValue={(option, value) => option.id === value.id}
                            onChange={(_event, value) => setPicked(value as CampaignOption | null)}
                            noOptionsText={t.formCampaignsNoMatch}
                            renderInput={(params) => (
                                <TextField {...params} autoFocus size='small' variant='outlined' placeholder={t.formCampaignsSearchPlaceholder} />
                            )}
                            data-automationtestid='banner-attach-campaign'
                        />
                        {placement && (
                            <HelpText sx={{ mt: '4px' }}>
                                {t.formCampaignsAttachHelp.replace('__placement__', t[`placement-${placement}`])}
                            </HelpText>
                        )}
                    </FormControl>
                </AttachFields>
            </ActionDialog>
        </Card>
    );
};

export default CampaignsSection;
