// PROTOTYPE: new — "Quality bar" (reference: generator-settings-split.html): the two min-max settings, with
// the sample pairs for an example product on the right showing which ones each threshold drops.
import React from 'react';
import Check from '@mui/icons-material/Check';
import Close from '@mui/icons-material/Close';
import ErrorOutline from '@mui/icons-material/ErrorOutline';
import FilterAltOutlined from '@mui/icons-material/FilterAltOutlined';
import { useTranslation } from '@/store';
import { boughtTogether, exampleProduct } from '@/components/ui/pages/personalization-settings/generator-settings/preview-data';
import { FieldMessage, NumberInput, NumberSpec, useSafeNumber } from '@/components/ui/pages/personalization-settings/generator-settings/SettingField';
import { Card, Demo, Explain, Kicker, Split } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';
import { PreviewHeading, ProductTile } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Preview.style';
import { Field, Metric, Pair, Pairs, QualityFields, Tally, Verdict } from '@/components/ui/pages/personalization-settings/generator-settings/styles/Index.style';

const QualityField: React.FC<{ spec: NumberSpec; title: string; defaultText: string }> = ({ spec, title, defaultText }) => {
    const id = spec.name;
    return (
        <Field>
            <label htmlFor={id}>{title}</label>
            <NumberInput {...spec} id={id} describedBy={`${id}-message`} />
            <FieldMessage id={`${id}-message`} name={spec.name} label={spec.label} defaultText={defaultText} />
        </Field>
    );
};

const QualityCard: React.FC = () => {
    const { translations } = useTranslation();
    const t = translations.personalizationGeneratorSettings!;
    const likelihoodSpec: NumberSpec = { name: 'settings.minMax.minLikelihood', label: t.minLikelihoodLabel, min: 1, max: 5, unit: t.unitPercent };
    const commonSpec: NumberSpec = { name: 'settings.minMax.minCommon', label: t.minCommonLabel, min: 1, max: 5 };
    const minLikelihood = useSafeNumber(likelihoodSpec);
    const minCommon = useSafeNumber(commonSpec);
    const kept = boughtTogether.filter((pair) => pair.likelihood >= minLikelihood && pair.shoppers >= minCommon).length;

    return (
        <Card aria-labelledby='generator-quality-title' data-automationtestid='generator-settings-quality-card'>
            <Split>
                <Explain>
                    <Kicker><span aria-hidden='true'><FilterAltOutlined /></span>{t.kickerQuality}</Kicker>
                    <h2 id='generator-quality-title'>{t.qualityTitle}</h2>
                    <p>{t.qualityDescription}</p>
                    <QualityFields>
                        <QualityField spec={likelihoodSpec} title={t.minLikelihoodName} defaultText='3%' />
                        <QualityField spec={commonSpec} title={t.minCommonName} defaultText='2' />
                    </QualityFields>
                </Explain>
                <Demo>
                    <PreviewHeading>
                        <ProductTile viewed small aria-hidden='true'><b>{exampleProduct.initial}</b></ProductTile>
                        <span>{t.boughtTogetherWith} <b>{exampleProduct.name}</b>:</span>
                    </PreviewHeading>
                    <Pairs role='list' aria-label={t.pairsLabel} data-automationtestid='generator-settings-pairs-preview'>
                        {boughtTogether.map((pair) => {
                            const lowLikelihood = pair.likelihood < minLikelihood;
                            const lowShoppers = pair.shoppers < minCommon;
                            const out = lowLikelihood || lowShoppers;
                            return (
                                <Pair key={pair.name} out={out} role='listitem'>
                                    <ProductTile small className='tile' aria-hidden='true'><b>{pair.initial}</b></ProductTile>
                                    <span className='name'>{pair.name}</span>
                                    <Metric low={lowLikelihood}>{t.likely.replace('__value__', String(pair.likelihood))}</Metric>
                                    <Metric low={lowShoppers}>{pair.shoppers === 1 ? t.shopper : t.shoppers.replace('__count__', String(pair.shoppers))}</Metric>
                                    <Verdict no={out}>{out ? <><Close />{t.dropped}</> : <><Check />{t.kept}</>}</Verdict>
                                </Pair>
                            );
                        })}
                    </Pairs>
                    <Tally none={kept === 0} aria-live='polite'>
                        {kept ? <Check /> : <ErrorOutline />}
                        <span><b>{kept}</b> {t.pairsThrough.replace('__total__', String(boughtTogether.length))}</span>
                    </Tally>
                </Demo>
            </Split>
        </Card>
    );
};

export default QualityCard;
