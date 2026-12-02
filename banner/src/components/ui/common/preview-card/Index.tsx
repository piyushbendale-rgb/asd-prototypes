import React from 'react';
import { parseHtmlString } from '@/utils/html';
import { LinearProgress } from '@mui/material';
import Link from '@/components/ui/common/link/Index';
import Icons from '@/components/ui/common/elements/Icons';
import Button from '@/components/ui/common/elements/input/Button/Index';
import CardMedia from '@/components/ui/common/elements/surface/CardMedia';
import { BasicDetailContainer, ButtonContainer, Card, Price, Header, HeaderLabel, HeaderAction, Container, MediaContainer, Title, MatchLabel, HybridSearchLabel, HeaderDetail } from '@/components/ui/common/preview-card/styles/Index.style';

export const PreviewCard: React.FC<
    {
        header: { index?: string, icon?: React.ReactNode, iconTitle?: string },
        isHybridSearch?: boolean,
        media?: { title: string; image: string };
        name?: string;
        price?: string;
        url?: string;
        match?: { label: string, value: number };
        detailModal?: { label: string, onClickHandler: () => void },
        children?: React.ReactNode;
    }
> = (
    {
        header,
        isHybridSearch,
        media,
        name,
        price,
        url,
        match,
        detailModal,
        children
    }
) => {
        return (
            <Card>
                <Header>
                    <HeaderAction>
                        {header.icon &&
                            <>
                                {header.icon}
                                <span className='text'>{header.iconTitle}</span>
                            </>
                        }
                    </HeaderAction>
                </Header>
                {
                    media &&
                    <>
                        <Container>
                            <MediaContainer>
                                <CardMedia
                                    src={media.image}
                                    alt='product Image'
                                />
                            </MediaContainer>
                            <BasicDetailContainer>
                                <HeaderDetail>
                                    {isHybridSearch && (
                                        <HybridSearchLabel>
                                            <span>
                                                <Icons.SparkleSecondaryMain fontSize='small' />
                                            </span>
                                        </HybridSearchLabel>
                                    )}
                                    <HeaderLabel sx={{ width: 'auto' }}><span>{header.index}</span></HeaderLabel>
                                </HeaderDetail>
                                <Title lineCount={2}><Link href={url ?? ''} target='_blank' isMultiLine={true}>{parseHtmlString(name ?? '')}</Link></Title>
                                {price &&
                                    <Price>
                                        {price}
                                    </Price>
                                }
                                {match &&
                                    <>
                                        <MatchLabel>{match.label}</MatchLabel>
                                        <LinearProgress variant='determinate' value={match.value} sx={{ height: '8px' }} />
                                    </>
                                }
                            </BasicDetailContainer>
                        </Container>
                        {detailModal &&
                            <ButtonContainer>
                                <Button
                                    size='small'
                                    variant='outlined'
                                    onClick={(e) => {
                                        e.preventDefault();
                                        detailModal.onClickHandler();
                                    }}
                                >
                                    {detailModal.label}
                                </Button>
                            </ButtonContainer>
                        }
                    </>
                }
                {!media && <HeaderLabel><span>{header.index}</span></HeaderLabel>}
                {children}
            </Card >
        );
    };
