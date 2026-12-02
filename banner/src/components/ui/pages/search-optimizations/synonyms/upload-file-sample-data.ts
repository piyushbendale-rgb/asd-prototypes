import { Synonyms } from '@/models/Synonyms';

export const SampleUploadDataOneWay: Synonyms[] = [
    {
        terms: ['fruit'],
        alternateTerms: ['strawberry', 'banana', 'apple'],
        enabled: true,
        type: 'one-way'
    },
    {
        terms: ['vegetable'],
        alternateTerms: ['broccoli', 'carrot', 'lettuce'],
        enabled: false,
        type: 'one-way'
    },
    {
        terms: ['nature', 'forest'],
        alternateTerms: ['trees', 'flowers', 'birds'],
        enabled: true,
        type: 'one-way'
    }
];

export const SampleUploadDataGrouped: Synonyms[] = [
    {
        terms: ['t-shirt', 'crew', 'tee', 'v-neck'],
        enabled: true,
        type: 'grouped'
    },
    {
        terms: ['red', 'crimson'],
        enabled: false,
        type: 'grouped'
    }
];
