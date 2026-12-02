import { unserialize } from 'php-serialize';

export const unserializePHPObj = (serializeObj: string) => {
    try {
        const scope: Record<string, any> = new Proxy({}, {
            get: () => function GenericPHPClass() { }
        });

        const instance = unserialize(serializeObj, scope);
        return JSON.parse(JSON.stringify({ ...instance }));
    }
    catch (error) {
        return JSON.parse(serializeObj);
    }
};
