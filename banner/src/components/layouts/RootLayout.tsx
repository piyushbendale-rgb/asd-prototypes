import Head from 'next/head';
import { usePage } from '@/store';
import theme from '@/components/theme';
import { CssBaseline } from '@mui/material';
import React, { Fragment, ReactNode } from 'react';
import { ThemeProvider } from '@mui/material/styles';

const RootLayout: React.FC<
  {
    children: ReactNode;
  }
> = (
  {
    children
  }
) => {
    const { page } = usePage();

    return (
      <Fragment>
        <Head>
          <title>{page.title}</title>
          <meta name="description" content={page.description || page.title} />
          <link rel="icon" href="/favicon.png" />
        </Head>

        <ThemeProvider theme={theme}>
          <CssBaseline />
          <main className="container">
            {children}
          </main>
        </ThemeProvider>
      </Fragment>
    );
  };

export default RootLayout;
