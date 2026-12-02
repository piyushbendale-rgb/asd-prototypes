import React, { useMemo } from 'react';

const IFrameHTMLParser: React.FC<
    {
        html: string;
        title?: string;
        style?: React.CSSProperties;
    }
> = (
    {
        html,
        title = 'Preview',
        style,
    }
) => {
        const srcDoc = useMemo(() => {
            return `<!doctype html>
            <html>
            <head>
                <meta charset='utf-8'>

                <style>
                    html,
                    body {
                        margin: 0;
                        padding: 0;
                        overflow-x: hidden;
                        overflow-y: auto;
                    }

                    *,
                    *::before,
                    *::after {
                        box-sizing: border-box;
                    }

                    img {
                        max-width: 100%;
                        height: auto;
                        object-fit: contain;
                    }

                    video {
                        max-width: 100%;
                        height: auto;
                    }

                    iframe {
                        max-width: 100%;
                    }

                    a {
                        color: inherit;
                    }
                </style>
            </head>

            <body>
            ${html}
            </body>
            </html>`;
        }, [html]);

        return (
            <iframe
                title={title}
                srcDoc={srcDoc}

                /*
                 * SECURITY CRITICAL:
                 *
                 * Allow JavaScript, but DO NOT allow same-origin.
                 *
                 * The content therefore runs in a unique opaque origin.
                 */
                sandbox='allow-scripts'
                referrerPolicy='no-referrer'
                loading='lazy'
                style={{
                    width: '100%',
                    height: '100%',
                    border: 0,
                    ...style,
                }}
            />
        );
    };

export default IFrameHTMLParser;
