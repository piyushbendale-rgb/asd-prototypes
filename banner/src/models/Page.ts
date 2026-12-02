import { Navigation } from '@/models/Navigation';

class Page {
    constructor(
        public title: string,
        public description: string,
        public activeMainNavigationPath?: string,
        public navigation?: Navigation,
        public header?: string,
        public subHeader?: string
    ) { }
}

export default Page;
