export interface GoogleAnalyticsInsightProcessed {
    // Visits
    visitsWithSearch: number;
    visitsWithoutSearch: number;
    visitsImpactPercent: number | null;

    // Orders
    ordersWithSearch: number;
    ordersWithoutSearch: number;
    ordersImpactPercent: number;

    // Revenue
    revenueWithSearch: number;
    revenueWithoutSearch: number;
    revenueImpactPercent: number;

    // Average Order Value
    averageOrderValueWithSearch: number;
    averageOrderValueWithoutSearch: number;
    averageOrderValueImpactMultiplier: number;
    averageOrderValueImpactType: string;

    // Revenue Per Visit
    revenuePerVisitWithSearch: number;
    revenuePerVisitWithoutSearch: number;
    revenuePerVisitImpactMultiplier: number;
    revenuePerVisitImpactType: string;

    // Conversion Rate
    conversionRateWithSearch: number;
    conversionRateWithoutSearch: number;
    conversionRateImpactMultiplier: number;
    conversionRateImpactType: string;

    // Valuable Rate
    valuableRateValue: number;
    valuableRateImpactType: string;

    // Impact Percent
    impactPercentVisits: number;
    impactPercentRevenue: number;
    impactPercentOrders: number;
    impactMultiplierAOV: number;
    impactMultiplierRPV: number;
    impactMultiplierCR: number;
}
