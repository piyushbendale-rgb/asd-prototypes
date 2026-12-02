import React from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useAppSelector, useTranslation } from '@/store';
import Typography from '@/components/ui/common/elements/layout/Typography';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import EllipsisTooltip from '@/components/ui/common/ellipsis-tooltip/Index';
import { Container, SortContainer, InfoContainer } from '@/components/ui/pages/off-site/recommendation-profiles/message-recommendation/toolbar/content-drawer/boosts/styles/TieBreaking.style';

export const TieBreaking: React.FC<{}> = () => {
    const { fieldMapByKeyId } = useAppSelector((state: RootState) => state.fieldsState);
    const { fieldSorts } = useAppSelector((state: RootState) => state.fieldSortsState);
    const defaultSort = fieldSorts?.[0];
    const { translations } = useTranslation();

    return (
        <>
            {defaultSort &&
                <Container>
                    <InfoContainer>
                        <Typography sx={{ width: '100px' }}>
                            <EllipsisTooltip>{fieldMapByKeyId[defaultSort.fieldId].name}</EllipsisTooltip>
                        </Typography>
                        <Box>
                            <Typography>
                                {translations.marketingAutomation!.boostDefaultRuleText}
                            </Typography>
                            <Tooltip title={translations.marketingAutomation!.boostDefaultRuleTextTooltip} placement='top'>
                                <Icons.InfoOutlined />
                            </Tooltip>
                        </Box>
                    </InfoContainer>
                    <SortContainer>
                        <Typography>{translations.marketingAutomation!.tieBreakerIsSortedText}</Typography>
                        <Icons.ArrowRight />
                        <Typography sx={{ display: 'flex', alignItems: 'center' }}>
                            {translations.marketingAutomation![`boostsottoption-option-${defaultSort.direction}`]} &nbsp;
                            {defaultSort.direction === 'asc' ? <Icons.Autorenew /> : <Icons.Sort />}
                        </Typography>
                    </SortContainer>
                </Container>
            }
        </>
    );
};
