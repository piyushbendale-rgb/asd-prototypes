import React from 'react';
import { useTranslation } from '@/store';
import { Navigation } from '@/models/Navigation';
import { RenderSection } from '@/components/ui/application/nav/RenderSection';
import { Drawer, List, NavTitle } from '@/components/ui/application/nav/styles/SubNavigation.style';

const SubNavigation: React.FC<
    {
        hoveredMenu: Navigation['key'] | null;
    }
> = (
    {
        hoveredMenu
    }
) => {
        const { translations } = useTranslation();

        if ((hoveredMenu?.children?.length ?? 0) === 0) return null;

        return (
            <Drawer
                anchor="left"
                variant="permanent"
                isOpen={hoveredMenu?.children?.length !== 0}
            >
                <NavTitle>
                    <span>{translations.navigation![hoveredMenu?.name || '']}</span>
                </NavTitle>
                <List>
                    {
                        hoveredMenu?.children
                        && hoveredMenu?.children?.map(item => <RenderSection section={item} key={item.name} />)
                    }
                </List>
            </Drawer>
        );
    };

export default SubNavigation;
