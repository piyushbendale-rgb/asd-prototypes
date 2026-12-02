import React from 'react';
import dynamic from 'next/dynamic';
import Box from '@/components/ui/common/elements/layout/Box';
import Typography from '@/components/ui/common/elements/layout/Typography';
import { AppBar, EditorActions, EditorContainer, Toolbar, ToolbarInfoAndActions, Container } from '@/components/ui/common/appshell/styles/Index.style';

const EllipsisTooltip = dynamic(() => import('@/components/ui/common/ellipsis-tooltip/Index'), {
    ssr: false
});

const AppShell: React.FC<
    {
        title: string | React.ReactNode;
        subtitle: string | React.ReactNode;
        children: React.ReactNode
        topLeftIcon?: React.ReactNode;
        actionButtons?: React.ReactNode;
        toolbarWidth?: number;
        contentDrawerOpen?: boolean;
        isResponsive?: boolean;
    }
> = (
    {
        title,
        children,
        subtitle,
        topLeftIcon,
        actionButtons,
        toolbarWidth,
        contentDrawerOpen,
        isResponsive
    }
) => {
        return (
            <Container>
                <AppBar contentDrawerOpen={contentDrawerOpen && isResponsive}>
                    <Toolbar>
                        {topLeftIcon}
                        <ToolbarInfoAndActions toolbarWidth={toolbarWidth ?? 0}>
                            <Box>
                                <Typography><EllipsisTooltip>{title}</EllipsisTooltip></Typography>
                                <Typography><EllipsisTooltip>{subtitle}</EllipsisTooltip></Typography>
                            </Box>
                            <EditorActions>{actionButtons}</EditorActions>
                        </ToolbarInfoAndActions>
                    </Toolbar>
                </AppBar>
                <EditorContainer>{children}</EditorContainer>
            </Container>
        );
    };

export default AppShell;
