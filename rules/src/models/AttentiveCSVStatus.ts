import { AttentiveCustomerDataStatus } from '@/enums/attentive-customer-data-status';

export interface AttentiveCSVStatus {
    customerCount: number;
    processingCustomerData: AttentiveCustomerDataStatus;
}
