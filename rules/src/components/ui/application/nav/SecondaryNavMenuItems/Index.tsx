import React from 'react';
import Asklo from '@/components/ui/application/nav/SecondaryNavMenuItems/asklo/Index';
import { NavList, Container } from '@/components/ui/application/nav/SecondaryNavMenuItems/styles/Index.style';

const SecondaryNavMenuItems = () => {
    return (
        <Container>
            <NavList>
                <Asklo />
            </NavList>
        </Container>
    );
};

export default SecondaryNavMenuItems;
