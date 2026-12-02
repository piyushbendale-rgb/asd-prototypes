import React from 'react';
import Box from '@/components/ui/common/elements/layout/Box';
import { Drawer } from '@/components/ui/common/appshell/styles/NestedDrawer.style';

const NestedDrawer: React.FC<
    {

        drawerWidth?: number;
        children: React.ReactNode;
        contentDrawerOpen: boolean;
    }
> = (
    {
        drawerWidth = 558,
        children,
        contentDrawerOpen
    }
) => {
        return (
            <Drawer
                variant="permanent"
                anchor="left"
                open={contentDrawerOpen}
                drawerWidth={drawerWidth}
            >
                <Box>
                    {children}
                </Box>
            </Drawer>
        );
    };

export default NestedDrawer;
