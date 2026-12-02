import React from 'react';
import { useAppDispatch, useTranslation } from '@/store';
import Icons from '@/components/ui/common/elements/Icons';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { setFormAction } from '@/store/spell-correction-blocklist/action';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Box } from '@/components/ui/pages/search-optimizations/spell-correction-blocklist/styles/EmptyList.style';

const EmptyList: React.FC<{}> = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();

    return (
        <EmptyListBox data-automationtestid='emptylistbox'>
            <Icons.ComputerAdd />
            <Box>
                <Typography>
                    {translations.spellCorrectionBlocklist!.emptySpellCorrectionBlocklistListTitle}
                </Typography>
                <Typography>
                    {translations.spellCorrectionBlocklist!.emptySpellCorrectionBlocklistListSubtitle}
                </Typography>
            </Box>
            <Button
                startIcon={<Icons.Add />}
                variant="outlined"
                onClick={() => appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }))}
                data-automationtestid='emptylistbox-addbutton'
            >
                {translations.spellCorrectionBlocklist!.addSpellCorrectionBlocklistButtonLabel}
            </Button>
        </EmptyListBox >
    );
};

export default EmptyList;
