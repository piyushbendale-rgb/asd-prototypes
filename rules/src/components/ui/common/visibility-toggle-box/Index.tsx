import React from 'react';
import { Box } from '@mui/material';
import IconButton from '@/components/ui/common/elements/input/Button/IconButton';
import { VisibilityBox } from '@/components/ui/common/visibility-toggle-box/styles/Index.style';

const VisibilityToggleBox: React.FC<
    {
        children: React.ReactNode;
        isVisible: boolean;
        onClick: () => void
    }
    > = (
        {
            children,
            isVisible,
            onClick
        }
    ) => {
        return (
            <VisibilityBox isVisible={isVisible}>
                <Box> {children}</Box>
                <IconButton
                    onClick={onClick}
                    size="small"
                    icon={isVisible ? 'VisibilityOutlined': 'VisibilityOffOutlined'}
                />
            </VisibilityBox>
        );
    };


export default VisibilityToggleBox;
