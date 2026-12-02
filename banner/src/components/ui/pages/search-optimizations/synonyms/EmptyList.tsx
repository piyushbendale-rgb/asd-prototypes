import React from 'react';
import { SynonymsType } from '@/enums/synonyms-type';
import Icons from '@/components/ui/common/elements/Icons';
import { MAX_SYNONYMS_LIMIT } from '@/store/synonyms/slice';
import EmptyListBox from '@/components/ui/common/empty-list-box/Index';
import Button from '@/components/ui/common/elements/input/Button/Index';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { setCurrentSynonymsAction, setFormAction } from '@/store/synonyms/action';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { BoxContainer, Box } from '@/components/ui/pages/search-optimizations/synonyms/styles/EmptyList.style';

const EmptyList: React.FC<
    {
        type: string
    }
> = (
    {
        type
    }
) => {
        const appDispatch = useAppDispatch();
        const { translations } = useTranslation();
        const { groupedSynonyms, oneWaySynonyms } = useAppSelector((state: RootState) => state.synonymsState);

        return (
            <BoxContainer>
                <EmptyListBox data-automationtestid='emptylistbox'>
                    <Icons.ComputerAdd />
                    <Box>
                        <Typography>
                            {translations.synonyms!.emptyListTitle}
                        </Typography>
                        <Typography>
                            {translations.synonyms!.emptyListSubtitle}
                        </Typography>
                    </Box>
                    <Button
                        startIcon={<Icons.Add />}
                        disabled={groupedSynonyms.length + oneWaySynonyms.length >= MAX_SYNONYMS_LIMIT}
                        variant="outlined"
                        onClick={() => {
                            appDispatch(setCurrentSynonymsAction(null));
                            appDispatch(setFormAction({ type: 'OPEN_CREATE_FORM' }));
                        }}
                        data-automationtestid='emptylistbox-addbutton'
                    >
                        {type === SynonymsType.GROUPED
                            ? translations.synonyms!.groupSynonymsAddButtonLabel
                            : translations.synonyms!.oneWaySynonymsAddButtonLabel}
                    </Button>
                </EmptyListBox>
            </BoxContainer>
        );
    };

export default EmptyList;
