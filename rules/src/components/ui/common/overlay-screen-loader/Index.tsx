import React from 'react';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Container } from '@/components/ui/common/overlay-screen-loader/style/Index.style';
import { BorderLinearProgress, LoaderBackdrop } from '@/components/ui/pages/visual-merchandising/campaign-editor/styles/SavingLoader.style';

const OverlayScreenLoader: React.FC<
    {
        isOpen: boolean;
        percentage: number;
        progressText: string;
    }
> = (
    {
        isOpen,
        percentage,
        progressText,
    }
) => {
        return (
            <LoaderBackdrop open={isOpen}>
                <Container>
                    <BorderLinearProgress variant="determinate" value={percentage} />
                </Container>
                <Typography>{progressText}</Typography>
            </LoaderBackdrop>
        );
    };

export default OverlayScreenLoader;
