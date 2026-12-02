import React from 'react';
import GuestLayout from '@/components/layouts/GuestLayout';
import PageNotFound from '@/components/ui/pages/404/Index';

//TODO: Translations will be supported later

export default function Custom404() {
    return (
        <GuestLayout
            title='404 | Page Not Found'
            description='he page you are looking for does not exist.'
        >
            <PageNotFound />
        </GuestLayout>
    );
}
