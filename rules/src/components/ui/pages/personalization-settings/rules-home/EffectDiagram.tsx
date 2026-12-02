// PROTOTYPE: new — the "What happens" picture for each rule type in the illustrated rules table
// (reference: rules-settings-illustrated.html). A row of tiles is a row of recommended products.
// Decorative only (aria-hidden): the rule type's name and description carry the meaning.
import React from 'react';
import Check from '@mui/icons-material/Check';
import Close from '@mui/icons-material/Close';
import Star from '@mui/icons-material/Star';
import PushPin from '@mui/icons-material/PushPin';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useTranslation } from '@/store';
import { GroupTone } from '@/components/ui/pages/personalization-settings/rules-home/group-tones';
import { RuleTypeKey } from '@/components/ui/pages/personalization-settings/rules-home/rule-types';
import { Arrow, Diagram, Pill, Plus, Separator, Stack, Tile, TileKind } from '@/components/ui/pages/personalization-settings/rules-home/styles/EffectDiagram.style';

const EffectDiagram: React.FC<{ ruleType: RuleTypeKey; tone: GroupTone }> = ({ ruleType, tone }) => {
    const { translations } = useTranslation();
    const t = translations.personalizationRulesHome!;
    const tile = (kind: TileKind = 'plain', content?: React.ReactNode, delay?: number) =>
        <Tile kind={kind} tone={tone} delay={delay}>{typeof content === 'string' ? <b>{content}</b> : content}</Tile>;

    const scene = (() => {
        switch (ruleType) {
            case 'excludedProducts':
                return <>{tile()}{tile()}{tile('removed', <Close />)}{tile()}{tile()}</>;
            case 'inactiveProducts':
                return <>{tile()}{tile('removed', <VisibilityOff />)}{tile()}{tile('removed', <VisibilityOff />)}{tile()}</>;
            case 'boostedProducts':
                return <>{tile('boosted', <Star />)}{tile()}{tile()}{tile('ghost')}{tile()}</>;
            case 'contextualGroups':
                return <>{tile('anchor', t.diagramMen)}<Separator />{tile('kept', t.diagramMen)}{tile('kept', t.diagramMen)}{tile('removed', t.diagramWomen)}{tile('removed', t.diagramKids)}</>;
            case 'blockedBrands':
                return <>{tile('anchor', 'A')}<Separator />{tile('removed', 'B')}{tile('plain', 'C')}{tile('plain', 'D')}{tile('plain', 'C')}</>;
            case 'similarProductRules':
                return <>{tile('anchor')}<Separator />{tile('pinned', <PushPin />, 420)}{tile('pinned', <PushPin />, 520)}{tile()}{tile()}</>;
            case 'crossSellProductRules':
                return <>{tile('anchor')}<Plus tone={tone}>+</Plus>{tile('pinned', <PushPin />, 420)}{tile()}{tile()}</>;
            case 'categoryCrossSellRules':
            case 'brandCrossSellRules': {
                const isCategory = ruleType === 'categoryCrossSellRules';
                return (
                    <>
                        <Pill kind='plain' tone={tone}>{isCategory ? t.diagramLeggings : t.diagramOwnLabel}</Pill>
                        <Arrow>→</Arrow>
                        <Stack>
                            <Pill kind='allowed' tone={tone}><Check />{isCategory ? t.diagramYogaMats : t.diagramSisterBrand}</Pill>
                            <Pill kind='blocked' tone={tone}>{isCategory ? t.diagramCoats : t.diagramRivalBrand}</Pill>
                        </Stack>
                    </>
                );
            }
            default:
                return null;
        }
    })();

    return scene ? <Diagram aria-hidden='true'>{scene}</Diagram> : null;
};

export default EffectDiagram;
