import { useCallback, useEffect, useState } from 'react';
import { BANNER_STATS_METRICS, BannerStatsMetric } from '@/models/Banner';

// Remembered per browser: a viewer's own preference, not shared.
const METRIC_KEY = 'banners-list-metric';

// The Performance column's metric (its header dropdown), default Impressions. Starts with the default so the server
// render and the first client render match, then applies the viewer's saved choice.
const useListMetric = () => {
    const [metric, setMetric] = useState<BannerStatsMetric>('impressions');

    useEffect(() => {
        try {
            const saved = JSON.parse(window.localStorage.getItem(METRIC_KEY) ?? 'null');
            if (BANNER_STATS_METRICS.includes(saved)) setMetric(saved);
        } catch {
            // Nothing saved, or storage is blocked: keep the default.
        }
    }, []);

    const change = useCallback((next: BannerStatsMetric) => {
        setMetric(next);
        try {
            window.localStorage.setItem(METRIC_KEY, JSON.stringify(next));
        } catch {
            // Not remembered; still applies until reload.
        }
    }, []);

    return [metric, change] as const;
};

export default useListMetric;
