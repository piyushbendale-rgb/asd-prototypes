import Head from 'next/head';
import React, { ReactNode } from 'react';

const ErrorBoundaryLayout: React.FC<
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

export default ErrorBoundaryLayout;
