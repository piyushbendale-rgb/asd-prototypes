import CommunicationTone from '@/enums/communication-tone-type';

export interface ConversationalSearch {
    id?: number;
    greetingMessage: string;
    aboutStore: string;
    frequentQuestions?: string[];
    communicationTone?: CommunicationTone | '';
    topCategories: string[];
    similarProductRecommendationsEnabled?: boolean;
    recommendationProfileId?: number;
    imageAssistedSearchEnabled?: boolean;
}
