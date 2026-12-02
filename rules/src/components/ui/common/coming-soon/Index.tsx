import React from 'react';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { Content } from '@/components/ui/common/coming-soon/styles/Index.style';

const ComingSoon: React.FC<
    {
        title: string;
        subtitle: string;
    }
> = (
    {
        title,
        subtitle,
    }
) => {
        return (
            <Content>
                <Typography>
                    {title}
                </Typography>
                <Typography>
                    {subtitle}
                </Typography>
            </Content>
        );
    };

export default ComingSoon;
