export enum SubscriptionStatusType {
    PAUSED = 'paused',
    CANCELLED = 'cancelled',
    ACTIVE = 'active',
    FUTURE = 'future',
    IN_TRIAL = 'in_trial',
    PAST_DUE = 'past_due'
}

export enum DunningStatusType {
    NOT_PAID = 'not_paid',
    PAYMENT_DUE = 'payment_due',
    PAID = 'paid',
    VOIDED = 'voided'
}
