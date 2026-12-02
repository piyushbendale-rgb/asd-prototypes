interface Variation {
    name: string,
    description: string,
    lowerBound: number,
    upperBound: number,
    color?: string,
    createdAt?: string,
    updatedAt?: string,
    resourceId?: number,
    id?: number
}

interface Winner {
    variationId: number,
    selectionStatus: string,
    updatedAt: string
}

export interface Experiment {
    originalResourceId: number,
    originalResourceName: string,
    startAt: string,
    endAt: string,
    createdAt: string,
    updatedAt: string,
    variations: Array<Variation>,
    name?: string,
    description?: string,
    id?: number | null,
    winner?: Winner
}
