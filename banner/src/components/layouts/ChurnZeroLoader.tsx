import Script from 'next/script';

const churnZeroEnable = process.env.NODE_ENV === 'production'
    ? (globalThis as { __CHURNZERO_ENABLE__?: string }).__CHURNZERO_ENABLE__ ?? 'BAKED_NEXT_PUBLIC_CHURNZERO_ENABLE'
    : process.env.NEXT_PUBLIC_CHURNZERO_ENABLE;

const churnZeroUrl = process.env.NODE_ENV === 'production'
    ? (globalThis as { __CHURNZERO_URL__?: string }).__CHURNZERO_URL__ ?? 'BAKED_NEXT_PUBLIC_CHURNZERO_URL'
    : process.env.NEXT_PUBLIC_CHURNZERO_URL;

const ChurnZeroLoader = () => {
    if (churnZeroEnable !== 'true' || !churnZeroUrl) return null;

    return (
        <>
            <Script id="churnzero-queue" strategy="afterInteractive">
                {'window.ChurnZero = window.ChurnZero || [];'}
            </Script>
            <Script
                id="churnzero-sdk"
                src={`${churnZeroUrl}/churnzero.js`}
                strategy="afterInteractive"
            />
        </>
    );
};

export default ChurnZeroLoader;
