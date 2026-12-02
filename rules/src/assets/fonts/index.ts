import localFont from 'next/font/local';

export const inter = localFont({
    src: [
        { path: './Inter_Regular.woff2', weight: '400', style: 'normal' },
        { path: './Inter_Medium.woff2', weight: '500', style: 'normal' },
        { path: './Inter_Bold.woff2', weight: '600', style: 'normal' },
    ],
    variable: '--font-inter',
    display: 'swap',
});
