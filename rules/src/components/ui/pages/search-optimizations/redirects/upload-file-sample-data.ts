import { Redirects } from '@/models/Redirects';

export const SampleRedirectsData: Redirects[] = [
    {
        terms: ['green nike shoes'],
        url: '/nike-shoes',
    },
    {
        terms: ['purple bag', 'green bag'],
        url: 'http://shoepeets.com/bags'
    },
    {
        terms: ['purse', 'purse-bag'],
        url: '/purse',
    }
];
