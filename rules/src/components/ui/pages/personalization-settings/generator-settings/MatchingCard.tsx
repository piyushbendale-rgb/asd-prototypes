// PROTOTYPE: new — "What counts as similar" (reference: generator-settings-split.html): the two similar rules
// as radio lists with a plain-words meaning, each followed by the sample products the chosen rule accepts.
import React from 'react';
import Check from '@mui/icons-material/Check';
import Close from '@mui/icons-material/Close';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import Radio from '@/components/ui/common/elements/input/Radio';
import { useTranslation } from '@/store';
import { exampleProduct, isSimilar, SIMILAR_RULES, similarCandidates } from '@/components/ui/pages/personalization-settings/generator-settings/preview-data';
import { automationId, defaultOf, useSettingField } from '@/components/ui/pages/personalization-settings/generator-settings/SettingField';
import { Card, Kicker } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Cards.style';
import { ProductTile } from '@/components/ui/pages/personalization-settings/similarity-settings/styles/Preview.style';
import {
    CardHead, CardSection, Example, ExampleHeading, RuleColumns, RuleOption, SimilarCard, SimilarStrip, Verdict
} from '@/components/ui/pages/personalization-settings/generator-settings/styles/Index.style';

const RuleField: React.FC<{ name: string; title: string; help: string }> = ({ name, title, help }) => {
    const { translations } = useTranslation();
    const t = translations.personalizationGeneratorSettings!;
    const { value, setFieldValue } = useSettingField(name);
    const rule = String(value);
    const meaning: Record<string, string> = {
        'Att1': t.ruleAtt1,
        'AnyAtt1': t.ruleAnyAtt1,
        'Att2': t.ruleAtt2,
        'AnyAtt1&2': t.ruleAnyAtt1And2,
        'Att1&2': t.ruleAtt1And2,
    };
    const accepted = similarCandidates.filter((candidate) => isSimilar(rule, candidate)).length;

    return (
        <fieldset data-automationtestid={automationId(name)}>
            <legend>{title}</legend>
            <p className='help'>{help}</p>
            <div>
                {SIMILAR_RULES.map((option) => (
                    <RuleOption key={option} checked={rule === option}>
                        <Radio
                            size='small'
                            name={name}
                            value={option}
                            checked={rule === option}
                            data-automationtestid={`${automationId(name)}-${option}`}
                            onChange={() => setFieldValue(name, option)}
                        />
                        <code>{option}</code>
                        <span>
                            {meaning[option]}
                            {option === defaultOf(name) && <span className='default'>{t.defaultTag}</span>}
                        </span>
                    </RuleOption>
                ))}
            </div>
            <Example aria-live='polite'>
                <ExampleHeading>
                    <ProductTile viewed small aria-hidden='true' sx={{ width: '24px', height: '30px', fontSize: '10px' }}>
                        <b>{exampleProduct.initial}</b>
                    </ProductTile>
                    <span className='text'>
                        {t.exampleWith} <code>{rule}</code>: {t.exampleFor} <b>{exampleProduct.name}</b>{' '}
                        ({exampleProduct.categories.join(', ')} · {exampleProduct.brand})
                    </span>
                    <span className='count'><b>{accepted}</b> {t.similarCount.replace('__total__', String(similarCandidates.length))}</span>
                </ExampleHeading>
                <SimilarStrip role='list'>
                    {similarCandidates.map((candidate) => {
                        const yes = isSimilar(rule, candidate);
                        return (
                            <SimilarCard key={candidate.name} no={!yes} role='listitem'>
                                <ProductTile className='tile' aria-hidden='true'><b>{candidate.initial}</b></ProductTile>
                                <span className='name'>{candidate.name}</span>
                                <span className='attributes'>{candidate.categories.join(', ')}<br />{candidate.brand}</span>
                                <Verdict no={!yes} start>{yes ? <><Check />{t.similar}</> : <><Close />{t.notSimilar}</>}</Verdict>
                            </SimilarCard>
                        );
                    })}
                </SimilarStrip>
            </Example>
        </fieldset>
    );
};

const MatchingCard: React.FC = () => {
    const { translations } = useTranslation();
    const t = translations.personalizationGeneratorSettings!;

    return (
        <Card aria-labelledby='generator-matching-title' data-automationtestid='generator-settings-matching-card'>
            <CardHead>
                <Kicker><span aria-hidden='true'><LayersOutlined /></span>{t.kickerMatching}</Kicker>
                <h2 id='generator-matching-title'>{t.matchingTitle}</h2>
                <p>{t.matchingDescription}</p>
            </CardHead>
            <CardSection>
                <RuleColumns>
                    <RuleField name='settings.similar.clickStreamRule' title={t.clickStreamRuleTitle} help={t.clickStreamRuleHelp} />
                    <RuleField name='settings.similar.topSellerRule' title={t.topSellerRuleTitle} help={t.topSellerRuleHelp} />
                </RuleColumns>
            </CardSection>
        </Card>
    );
};

export default MatchingCard;
