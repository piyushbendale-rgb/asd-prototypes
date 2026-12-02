import React from 'react';
import { AlertProps } from '@mui/material';
import { AlertBox } from '@/components/ui/common/max-limit-banner/styles/Index.style';

const MaxLimitBanner: React.FC<
    {
        message: string,
        maxLimit?: number,
        currentRecordsCount?: number
    } & AlertProps
> = (
    {
        message,
        maxLimit = 0,
        currentRecordsCount = 0,
        ...rest
    }
) => {
        if (currentRecordsCount < maxLimit) return null;

        return (
            <AlertBox data-automationtestid='max-limit-alert' {...rest} text={message} icon={false}>
            </AlertBox>
        );
    };

export default MaxLimitBanner;
