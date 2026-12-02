//TODO: This is temporary translation object just to store key value pair of text to avoid text scattered across application
// This file code will be replaced with proper translation platform probably i18n library
import translations from '@/utils/translation/translationSet';

const t = (key: string): string => translations[key] || key;

export default t;
