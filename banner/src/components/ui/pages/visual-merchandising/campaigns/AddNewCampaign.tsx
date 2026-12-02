import React from 'react';
import { useRouter } from 'next/router';
import { CampaignType } from '@/enums/campaigns-type';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import { CampaignTriggerType } from '@/enums/campaign-editor';
import { ExperimentalFlagType } from '@/enums/experimental-flag-type';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { setCampaignTypeSelectFormAction, setCampaignEditorDialogAction, createCampaignObjectAction } from '@/store/campaign-editor/action';

const AddNewCampaign: React.FC<
    {
        type: CampaignType;
    }
> = (
    {
        type
    }
) => {

        const { translations } = useTranslation();
        const appDispatch = useAppDispatch();
        const router = useRouter();

        const onNewCampaignClick = async () => {
            if (type === CampaignType.GLOBAL_CAMPAIGNS) {
                appDispatch(createCampaignObjectAction(CampaignTriggerType.GLOBAL, null, [], ExperimentalFlagType.EMPTY));
                await router.push(
                    '/visual-merchandising/campaigns?tool-menu=campaign',
                    undefined,
                    { shallow: true }
                );
                appDispatch(setCampaignEditorDialogAction({ type: 'OPEN_EDITOR_DIALOG' }));
            } else {
                appDispatch(setCampaignTypeSelectFormAction({ type: 'OPEN_CAMPAIGN_TYPE_FORM' }));
            }
        };

        return (
            <Button
                startIcon={<Icons.Add />}
                variant="contained"
                data-automationtestid='addbutton'
                onClick={onNewCampaignClick}
            >
                {translations.campaign!.addMerchandisingButtonLabel}
            </Button>
        );
    };

export default AddNewCampaign;
