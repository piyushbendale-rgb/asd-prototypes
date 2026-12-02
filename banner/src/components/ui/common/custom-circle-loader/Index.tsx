import React from 'react';
import CircularProgress from '@/components/ui/common/elements/feedback/Progress/CircularProgress';
import { Container, ProgressBox } from '@/components/ui/common/custom-circle-loader/styles/Index.style';

const CustomCircleLoader: React.FC<
    {
        isLoading: boolean;
    }
> = (
    {
        isLoading
    }
) => {
        if (isLoading) {
            return (
                <Container>
                    <ProgressBox>
                        <CircularProgress
                            size='16px'
                            color='inherit'
                        />
                    </ProgressBox>
                </Container>
            );
        }
        return;
    };

export default CustomCircleLoader;
