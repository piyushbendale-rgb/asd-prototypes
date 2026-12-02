import { Tooltip } from '@mui/material';
import React, { useRef, useState } from 'react';
import { Container } from '@/components/ui/common/data-table/styles/DataTableHeader.style';

const DataTableHeader: React.FC<
    {
        text: string
    }
> = (
    {
        text
    }
) => {
        const textRef = useRef<HTMLDivElement | null>(null);
        const [isOverflowing, setIsOverflowing] = useState<boolean>(false);

        const handleMouseEnter = () => {
            if (textRef.current) {
                const isTextOverflowing = textRef.current.scrollWidth > textRef.current.clientWidth;
                setIsOverflowing(isTextOverflowing);
            }
        };

        return (
            <Tooltip
                title={isOverflowing && textRef.current?.textContent}
                placement='bottom'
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
                                options: { offset: [0, 0] },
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
                    onMouseEnter={handleMouseEnter}
                >
                    {text}
                </Container>
            </Tooltip>
        );
    };

export default DataTableHeader;
