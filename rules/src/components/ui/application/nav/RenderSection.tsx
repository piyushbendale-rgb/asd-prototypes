import React, { useState } from 'react';
import { useTranslation } from '@/store';
import { NavigationSection } from '@/models/Navigation';
import Icons from '@/components/ui/common/elements/Icons';
import Collapse from '@/components/ui/common/elements/utils/Collapse';
import { RenderLeaf } from '@/components/ui/application/nav/RenderLeaf';
import List from '@/components/ui/common/elements/data-display/List/Index';
import ListItemText from '@/components/ui/common/elements/data-display/List/ListItemText';
import { ListItemButton } from '@/components/ui/application/nav/styles/RenderSection.style';

export const RenderSection: React.FC<
    {
        section: NavigationSection,
    }
> = (
    {
        section
    }
) => {
        const [open, setOpen] = useState(true);
        const handleClick = () => setOpen(!open);
        const { translations } = useTranslation();

        return (
            <>
                <ListItemButton onClick={handleClick}>
                    <ListItemText primary={translations.navigation![section.name]} />
                    {open ? <Icons.ArrowDropUp /> : <Icons.ArrowDropDown />}
                </ListItemButton>
                <Collapse
                    in={open}
                    timeout="auto"
                    unmountOnExit>
                    <List
                        component="div"
                        disablePadding
                    >
                        {section.children.map(child => {
                            return <RenderLeaf
                                sectionPath={section.path}
                                leaf={child}
                                key={child.name} />;
                        })}
                    </List>
                </Collapse>
            </>
        );
    };
