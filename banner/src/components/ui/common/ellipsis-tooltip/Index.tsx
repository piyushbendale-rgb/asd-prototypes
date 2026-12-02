import { Tooltip } from '@mui/material';
import React, { useRef, useState, ReactNode } from 'react';
import { Container } from '@/components/ui/common/ellipsis-tooltip/styles/Index.style';

const EllipsisTooltip: React.FC<
    {
        children: ReactNode;
        lineClamp?: number
    }
> = (
    {
        children,
        lineClamp
    }
) => {
        const textRef = useRef<HTMLDivElement | null>(null);
        const [isOverflowing, setIsOverflowing] = useState<boolean>(false);

        const handleMouseEnter = () => {
            if (textRef.current) {
                const isTextOverflowing = textRef.current.scrollWidth > textRef.current.clientWidth
                    || textRef.current.scrollHeight > textRef.current.clientHeight;
                setIsOverflowing(isTextOverflowing);
            }
        };

        return (
            <Tooltip
                title={isOverflowing && textRef.current?.textContent}
                placement="bottom"
                disableInteractive
                PopperProps={{
                    disablePortal: true,
                    popperOptions: {
                        strategy: 'fixed',
                        modifiers: [
                            {
                                name: 'preventOverflow',
                                options: {
                                    boundary: 'window',
                                },
                            },
                            {
                                name: 'offset',
                                options: { offset: [0, -10] },
                            },
                        ],
                    },
                }}
                componentsProps={{
                    tooltip: {
                        sx: {
                            maxWidth: 250,
                            whiteSpace: 'normal',
                            wordWrap: 'break-word',
                        },
                    },
                }}
            >
                <Container
                    ref={textRef}
                    lineClamp={lineClamp}
                    onMouseEnter={handleMouseEnter}
                >
                    {children}
                </Container>
            </Tooltip>
        );
    };

export default EllipsisTooltip;
