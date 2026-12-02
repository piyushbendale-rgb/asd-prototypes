import React from 'react';
import Typography from '@/components/ui/common/elements/layout/Typography';
import List from '@/components/ui/common/elements/data-display/List/Index';
import ListItem from '@/components/ui/common/elements/data-display/List/ListItem';
import ListItemText from '@/components/ui/common/elements/data-display/List/ListItemText';

const ItemList: React.FC<
    {
        title?: string
        items: string[]
    }
> = (
    {
        title,
        items
    }
) => {
        return (
            <>
                {title && <Typography>{title}</Typography>}
                <List>
                    {items.map((item, index) => (
                        <ListItem key={index}>
                            <ListItemText primary={item} />
                        </ListItem>
                    ))}
                </List>
            </>
        );
    };

export default ItemList;
