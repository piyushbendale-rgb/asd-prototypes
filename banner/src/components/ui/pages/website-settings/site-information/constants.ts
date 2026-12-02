import { JsonMaxLineLength } from '@/enums/json-max-line-length';

export const JsonMaxLineLengthLabel: Record<JsonMaxLineLength, string> = {
    [JsonMaxLineLength.DEFAULT_2_MB]: 'Default (2MB)',
    [JsonMaxLineLength.MB_3]: '3MB',
    [JsonMaxLineLength.MB_4]: '4MB',
    [JsonMaxLineLength.MB_5]: '5MB',
    [JsonMaxLineLength.MB_6]: '6MB',
    [JsonMaxLineLength.MB_8]: '8MB',
    [JsonMaxLineLength.MB_10]: '10MB',
};
