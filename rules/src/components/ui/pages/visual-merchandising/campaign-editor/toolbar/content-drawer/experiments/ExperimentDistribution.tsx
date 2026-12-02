import React, { useEffect, useState } from 'react';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { setVariationBoundValuesAction } from '@/store/campaign-editor/experiment-action';
import { Container, TrackSegment, VariationLabel, Slider, Section, SectionTitle, SectionSubtitle } from '@/components/ui/pages/visual-merchandising/campaign-editor/toolbar/content-drawer/experiments/styles/ExperimentDistribution';

const MIN_BOUND = 6;
const MAX_BOUND = 94;
const FINAL_BOUND = 99;

const ExperimentDistribution: React.FC<{}> = () => {
    const { currentExperiment } = useAppSelector((state: RootState) => state.campaignEditorState);
    const { experimentLiveState } = useAppSelector((state: RootState) => state.campaignEditorState);
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [upperBounds, setUpperBounds] = useState<number[]>([]);
    const [sliderValues, setSliderValues] = useState<number[]>([]);

    useEffect(() => {
        const newUpperBounds = currentExperiment?.variations.map(v => v.upperBound);
        const newSliderValues = currentExperiment?.variations
            .filter(v => v.upperBound !== FINAL_BOUND)
            .map(v => v.upperBound);

        setUpperBounds(newUpperBounds ?? []);
        setSliderValues(newSliderValues ?? []);
    }, [currentExperiment?.variations]);

    // Dispatch Redux update only after slider interaction is complete (on mouse up)
    const handleChangeCommitted = (_: Event | React.SyntheticEvent) => {
        // Ensure final bound is always appended
        const fullValues = [...sliderValues, FINAL_BOUND];
        appDispatch(setVariationBoundValuesAction(fullValues));
    };

    const isValidSpacing = (values: number[]) => {
        if (values[0] < MIN_BOUND - 1) return false;
        for (let i = 1; i < values.length; i++) {
            const gap = values[i] - values[i - 1]; // upper[i] - upper[i-1]
            if (gap < MIN_BOUND) return false;
        }
        return values[values.length - 1] <= MAX_BOUND;
    };


    // Update local state immediately on slider change for responsive UI
    // Avoid Redux dispatch here to prevent unnecessary re-renders and lag
    const handleChange = (_: Event, newValues: number | number[]) => {
        if (Array.isArray(newValues) && isValidSpacing(newValues)) {
            const adjustedValues = newValues.map((val, index, arr) => {
                const prev = index > 0 ? arr[index - 1] + MIN_BOUND : MIN_BOUND;
                return Math.max(prev, Math.min(val, MAX_BOUND));
            });
            setSliderValues(adjustedValues);
            setUpperBounds([...adjustedValues, FINAL_BOUND]);
        }
    };

    const calculateLabelValues = (value: number, index: number) => {
        const prevValue = index === 0 ? 0 : upperBounds[index - 1];
        const midPoint = (prevValue + value) / 2;
        const percentage = (value === FINAL_BOUND ? 100 : value) - prevValue;
        const left = (midPoint / 100) * 100;
        const label = percentage + '%';
        return { left, percentage, label };
    };

    const calculateTrackValues = (value: number, index: number) => {
        const prevValue = index === 0 ? 0 : upperBounds[index - 1];
        const width = (((value === 99 ? 100 : value) - prevValue) / 100) * 100;
        const left = (prevValue / 100) * 100;
        return { left, width };
    };

    return (
        <Section>
            <SectionTitle>{translations.campaignEditor!.experimentCustomerPlacementTitle}</SectionTitle>
            <SectionSubtitle>{translations.campaignEditor!.experimentCustomerPlacementSubTitle}</SectionSubtitle>
            <Container>
                {
                    upperBounds.map((value: any, index: any) => {
                        const { left, width } = calculateTrackValues(value, index);
                        return (
                            <TrackSegment
                                key={index}
                                left={left}
                                width={width}
                                backgroundColor={currentExperiment?.variations[index % currentExperiment?.variations.length]?.color ?? ''}
                            />
                        );
                    })
                }

                <Slider
                    min={1}
                    step={1}
                    max={100}
                    disableSwap
                    track={false}
                    value={sliderValues}
                    onChange={handleChange}
                    onChangeCommitted={handleChangeCommitted}
                    disabled={['LIVE', 'EXPIRED'].includes(experimentLiveState)}
                />
                {
                    upperBounds.map((value: any, index: any) => {
                        const { left, percentage, label } = calculateLabelValues(value, index);

                        return (
                            <VariationLabel key={index} left={left}>
                                {percentage < 16 ? `${percentage}%` : label}
                            </VariationLabel>
                        );
                    })
                }
            </Container>
        </Section>
    );
};

export default ExperimentDistribution;
