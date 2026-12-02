import React, { useRef, useState } from 'react';
import NextLink, { LinkProps } from 'next/link';
import { ExitToAppOutlined, OpenInNewOutlined } from '@mui/icons-material';
import Tooltip from '@/components/ui/common/elements/data-display/Tooltip';
import { Container } from '@/components/ui/common/link/styles/Index.style';

const Link: React.FC<
    LinkProps &
    {
        label?: string
        target?: string
        onKeyDown?: (_e: React.KeyboardEvent<HTMLAnchorElement>) => void
        children?: React.ReactNode
        showIcon?: boolean
        showUnderline?: boolean
        isMultiLine?: boolean
    }
> = (
    {
        label,
        target = '_self',
        onKeyDown,
        showIcon = false,
        showUnderline = false,
        isMultiLine = false,
        children,
        ...props
    }
) => {
        const textRef = useRef<HTMLAnchorElement | null>(null);
        const [isOverflowing, setIsOverflowing] = useState<boolean>(false);

        // Check for overflow when mouse enters the link
        const handleMouseEnter = () => {
            if (textRef.current) {
                const isTextOverflowing =
                    textRef.current.scrollHeight > textRef.current.clientHeight;
                setIsOverflowing(isTextOverflowing);
            }
        };

        return (
            <NextLink target={target} onKeyDown={onKeyDown} {...props}>
                <Tooltip
                    title={isOverflowing && textRef.current?.textContent}
                    placement="bottom"
                >
                    <Container
                        ref={textRef}
                        showIcon={showIcon}
                        isMultiLine={isMultiLine}
                        showUnderline={showUnderline}
                        onMouseEnter={handleMouseEnter}
                    >
                        {children || label}
                        {showIcon && (
                            target === '_blank' ? <OpenInNewOutlined /> : <ExitToAppOutlined />
                        )}
                    </Container>
                </Tooltip>
            </NextLink>
        );
    };

export default Link;
