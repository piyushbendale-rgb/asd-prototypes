import React from 'react';
import theme from '@/components/theme';
import { useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { AddButton, StyledCard } from '@/components/ui/pages/personalization-settings/rules-settings/styles/AddNewCard.style';

const AddNewCard: React.FC<
    {
        onAddNew: () => void
        error: boolean;
    }
> = (
    {
        onAddNew,
        error
    }
) => {
        const { translations } = useTranslation();
        return (
            <Box sx={{ cursor: error ? 'not-allowed' : 'pointer', background: theme.palette.athos.custom04 }} onClick={error ? undefined : onAddNew}>
                <StyledCard>
                    <Box sx={{ margin: 'auto 0' }}>
                        <AddButton sx={{ color: error ? theme.palette.athos.custom07 : theme.palette.athos.custom03 }}>
                            <Typography><Icons.Add sx={{ fontSize: '36px' }} /></Typography>
                        </AddButton>
                        <Typography sx={{ textAlign: 'center', mt: '12px', fontWeight: 400, color: theme.palette.athos.custom02 }}>
                            {translations.personalizationSettings!.rulesDialogAddNewButtonLabel}
                        </Typography>
                    </Box>
                </StyledCard>
            </Box>
        );
    };

export default AddNewCard;
