import { useState } from 'react';
import usePageKeyboardShortcuts from '@/hooks/usePageKeyboardShortcuts';
import MenuList from '@/components/ui/application/spotlight-navigation/MenuList';
import { Dialog, Container } from '@/components/ui/application/spotlight-navigation/style/Index.style';

const SpotlightNavigation = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    usePageKeyboardShortcuts({
        bindings: [
            {
                key: 'k',
                ctrl: true,
                preventDefault: true,
                handler: () => setIsOpen(true)
            },
            {
                key: 'k',
                meta: true,
                preventDefault: true,
                handler: () => setIsOpen(true)
            },
            {
                key: 'Escape',
                handler: () => setIsOpen(false)
            }
        ]
    });

    return (
        <Dialog
            open={isOpen}
            onClose={() => setIsOpen(false)}
            aria-hidden='false'
        >
            <Container>
                <MenuList onClose={() => setIsOpen(false)} />
            </Container>
        </Dialog>
    );
};

export default SpotlightNavigation;
