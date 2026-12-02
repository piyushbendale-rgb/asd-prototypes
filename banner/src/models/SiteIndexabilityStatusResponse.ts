import { ValidateIndexabilityStepStatus } from '@/enums/validate-indexability-step-status';

export type ValidateIndexabilityStep = {
    stepNumber: number;
    stepName: string;
    stepComplete: boolean;
    stepLink: string;
    stepKey: ValidateIndexabilityStepStatus;
    message: string;
};

export type ValidateIndexabilityStatusResponse = {
    status: boolean;
    steps: ValidateIndexabilityStep[];
};
