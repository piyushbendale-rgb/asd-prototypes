
declare module '*.scss' {
    const content: { [className: string]: string };
    export default content;
}

// Inform TypeScript about how SVG imports are handled - as Components
declare module '*.svg' {
    import * as React from 'react';
    const SVG: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
    export default SVG;
}

declare module '*.csv' {
    const value: Array<Array<string | boolean | number | null>>;
    export default value;
}

// newrelic ships no types; only what src/ reads is declared.
declare module 'newrelic' {
    const newrelic: { agent?: unknown };
    export default newrelic;
}

declare namespace NodeJS {
    interface ProcessEnv {
        NEXT_PUBLIC_CHURNZERO_APP_KEY?: string;
        NEXT_PUBLIC_CHURNZERO_ENABLE?: string;
        NEXT_PUBLIC_CHURNZERO_URL?: string;
    }
}
