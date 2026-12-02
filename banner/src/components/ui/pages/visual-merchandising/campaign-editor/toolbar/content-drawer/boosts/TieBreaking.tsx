import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import { RootState, useAppSelector, useFields, useTranslation } from '@/store';
import { Container, SortContainer, InfoContainer } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/boosts/styles/TieBreaking.style';

export const TieBreaking: React.FC<{}> = () => {
    const { fieldMapByKeyId } = useFields();
    const { fieldSorts } = useAppSelector((state: RootState) => state.fieldSortsState);
    const defaultSort = fieldSorts?.[0];
    const { translations } = useTranslation();

    return (
        <>
            {defaultSort
                && fieldMapByKeyId[defaultSort.fieldId]
                && <Container>
                    <InfoContainer>
                        <Typography sx={{ width: '100px' }}>
                            <EllipsisTooltip>{fieldMapByKeyId[defaultSort.fieldId].name}</EllipsisTooltip>
                        </Typography>
                        <Box>
                            <Typography>
                                {translations.campaignEditor!.boostDefaultRuleText}
                            </Typography>
                            <Tooltip title={translations.campaignEditor!.boostDefaultRuleTextTooltip} placement='top'>
                                <Icons.InfoOutlined />
                            </Tooltip>
                        </Box>
                    </InfoContainer>
                    <SortContainer>
                        <Typography>{translations.campaignEditor!.tieBreakerIsSortedText}</Typography>
                        <Icons.ArrowRight />
                        <Typography sx={{ display: 'flex', alignItems: 'center' }}>
                            {translations.campaignEditor![`boostsottoption-option-${defaultSort.direction}`]} &nbsp;
                            {defaultSort.direction === 'asc' ? <Icons.Autorenew /> : <Icons.Sort />}
                        </Typography>
                    </SortContainer>
                </Container>
            }
        </>
    );
};
