import Head from 'next/head';
import delay from 'lodash/delay';
import React, { ReactNode } from 'react';
import { useAppDispatch } from '@/store';
import { useBroadcastChannel } from '@/hooks/useBroadcastChannel';
import { trackUserflowEventAction } from '@/store/user-flow/action';

const GuestLayout: React.FC<
    {
        title?: string;
        description?: string;
        children: ReactNode;
    }
> = (
    {
        title,
        description,
        children
    }
) => {
        const appDispatch = useAppDispatch();

        useBroadcastChannel(
            [
                'SUCCESSFUL_SIGNIN',
            ], (name) => {
                appDispatch(trackUserflowEventAction('received_broadcast_channel_message', { 'broadcast_channel_name': name }, true));
                delay(() => window.location.reload(), 500);
            });

        return (
            <main className="container">
                {title && (
                    <Head>
                        <title>{title}</title>
                        <meta name="description" content={description || title} />
                    </Head>
                )}
                {children}
            </main>
        );
    };

export default GuestLayout;
