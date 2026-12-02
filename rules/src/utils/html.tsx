// PROTOTYPE: modified from management-console@01ecf895d — uses browser-only `dompurify` instead of
// `isomorphic-dompurify`. The isomorphic package pulls jsdom → html-encoding-sniffer → @exodus/bytes (ESM-only)
// into the server bundle, which crashed every SSR page on Vercel with ERR_REQUIRE_ESM. The HTML is now sanitised
// and injected only in the browser: empty on the server and during hydration, filled straight after.
import React, { useSyncExternalStore } from 'react';
import DOMPurify from 'dompurify';
import Box from '@/components/ui/common/elements/layout/Box';

const subscribe = () => () => { };
const useIsClient = () => useSyncExternalStore(subscribe, () => true, () => false);

const SanitizedHtml: React.FC<{ html: string; as: React.ElementType }> = ({ html, as: CustomTag }) => {
    const isClient = useIsClient();
    return <CustomTag dangerouslySetInnerHTML={{ __html: isClient ? DOMPurify.sanitize(html) : '' }} />;
};

export const parseHtmlString = (htmlString: string, CustomTag: React.ElementType = Box): React.JSX.Element =>
    <SanitizedHtml html={htmlString} as={CustomTag} />;

export const isElementFullyInViewport = (el: Element) => {
    const rect = el.getBoundingClientRect();

    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
};
