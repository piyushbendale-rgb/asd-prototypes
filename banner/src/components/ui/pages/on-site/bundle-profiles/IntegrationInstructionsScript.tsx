import React, { useState } from 'react';
import Icons from '@/components/ui/common/elements/Icons';
import Box from '@/components/ui/common/elements/layout/Box';
import { RootState, useTranslation, useAppSelector } from '@/store';
import Button from '@/components/ui/common/elements/input/Button/Index';
import { ScriptContainer, ScriptBlock, ScriptBlockHeader, ScriptBlockLabel, ScriptBlockHint, CodeSurface, HighlightedEntry, CodeRow } from '@/components/ui/pages/on-site/bundle-profiles/styles/IntegrationInstructionsScript.style';

const COPIED_INDEX = {
    HEAD_SCRIPT_COPIED: 0,
    PLACEMENT_DIV_COPIED: 1
};

const buildEntry = (tag: string, position: number) =>
    `        {
            tag: '${tag}',
            selector: 'athos-recs-${position}',
        }`;

const buildPlacementDiv = (position: number) =>
    `<div class="athos-recs-${position}"></div>`;

const buildHeadScript = (
    tag: string,
    position: number,
    isProductPage: boolean,
    isDynamicCustom: boolean,
    isCategoryTrending: boolean,
    isBrandTrending: boolean
) => {
    const before = ['<script type="athos/recommendations">'];

    if (isProductPage || isDynamicCustom || isCategoryTrending || isBrandTrending) {
        before.push('    globals = {');

        if (isProductPage) {
            before.push('        products: [\'/* current product SKU */\'],');
        }

        if (isDynamicCustom) {
            before.push('        filters: [ /* array of filters */ ],');
            before.push('        query: \'/* search query string */\',');
        }

        if (isCategoryTrending) {
            before.push('        category: [\'/* current category ID */\'],');
        }

        if (isBrandTrending) {
            before.push('        brand: [\'/* current brand ID */\'],');
        }

        before.push('    };');
    }

    before.push('    profiles = [');

    for (let index = 1; index < position; index++) {
        before.push(`${buildEntry(`/* existing profile tag ${index} */`, index)},`);
    }

    return {
        before: before.join('\n'),
        entry: buildEntry(tag, position),
        after: ['    ];', '</script>'].join('\n')
    };
};

const IntegrationInstructionsScript: React.FC<{}> = () => {
    const { translations } = useTranslation();
    const [copiedIndex, setCopiedIndex] = useState(-1);
    const { currentRecommendation } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);
    const { profilePosition, position } = useAppSelector((state: RootState) => state.bundleRecommendationEditorState.integrationInstructions);

    const isFirst = profilePosition === 'first';
    const profileNumber = isFirst ? 1 : position ?? 2;
    const { before, entry, after } = buildHeadScript(
        currentRecommendation?.tag ?? '',
        profileNumber,
        currentRecommendation?.placement === 'product-page',
        currentRecommendation?.recType === 'custom-bundle' && currentRecommendation?.customType === 'dynamic',
        currentRecommendation?.recType === 'trending-bundle' && currentRecommendation?.trendingType === 'category',
        currentRecommendation?.recType === 'trending-bundle' && currentRecommendation?.trendingType === 'brand'
    );
    const placementDiv = buildPlacementDiv(profileNumber);
    const fullScript = [before, entry, after].join('\n');

    const handleCopy = (value: string, index: number) => {
        navigator.clipboard.writeText(value);
        setCopiedIndex(index);
    };

    return (
        <ScriptContainer>
            <ScriptBlock>
                <ScriptBlockHeader>
                    <Box>
                        <ScriptBlockLabel>
                            {translations.bundleProfiles!.integrationHeadScriptLabel}
                        </ScriptBlockLabel>
                        <ScriptBlockHint>
                            {translations.bundleProfiles!.integrationHeadScriptHint}
                        </ScriptBlockHint>
                    </Box>
                </ScriptBlockHeader>
                <CodeSurface>
                    {isFirst
                        ? <CodeRow>
                            <Box>{fullScript}</Box>
                            <Button
                                variant='outlined'
                                onClick={() => handleCopy(
                                    fullScript,
                                    COPIED_INDEX.HEAD_SCRIPT_COPIED
                                )}
                                endIcon={<Icons.CopyAllOutlined />}
                                data-automationtestid='form-integrationcopyscriptbutton'
                            >
                                {copiedIndex === COPIED_INDEX.HEAD_SCRIPT_COPIED
                                    ? translations.bundleProfiles!.integrationCopyButtonCopiedLabel
                                    : translations.bundleProfiles!.integrationCopyButtonLabel
                                }
                            </Button>
                        </CodeRow>
                        : <>
                            {before}
                            <HighlightedEntry>
                                {entry}
                                <Button
                                    variant='outlined'
                                    onClick={() => handleCopy(
                                        entry, COPIED_INDEX.HEAD_SCRIPT_COPIED
                                    )}
                                    endIcon={<Icons.CopyAllOutlined />}
                                    data-automationtestid='form-integrationcopyscriptbutton'
                                >
                                    {copiedIndex === COPIED_INDEX.HEAD_SCRIPT_COPIED
                                        ? translations.bundleProfiles!.integrationCopyButtonCopiedLabel
                                        : translations.bundleProfiles!.integrationCopyButtonLabel
                                    }
                                </Button>
                            </HighlightedEntry>
                            {after}
                        </>
                    }
                </CodeSurface>
            </ScriptBlock>

            <ScriptBlock>
                <ScriptBlockHeader>
                    <Box>
                        <ScriptBlockLabel>
                            {translations.bundleProfiles!.integrationPlacementDivLabel}
                        </ScriptBlockLabel>
                        <ScriptBlockHint>
                            {translations.bundleProfiles!.integrationPlacementDivHint}
                        </ScriptBlockHint>
                    </Box>
                </ScriptBlockHeader>
                <CodeSurface>
                    <CodeRow>
                        <Box>{placementDiv}</Box>
                        <Button
                            variant='outlined'
                            onClick={() => handleCopy(placementDiv, COPIED_INDEX.PLACEMENT_DIV_COPIED)}
                            endIcon={<Icons.CopyAllOutlined />}
                            data-automationtestid='form-integrationcopydivbutton'
                        >
                            {copiedIndex === COPIED_INDEX.PLACEMENT_DIV_COPIED
                                ? translations.bundleProfiles!.integrationCopyButtonCopiedLabel
                                : translations.bundleProfiles!.integrationCopyButtonLabel
                            }
                        </Button>
                    </CodeRow>
                </CodeSurface>
            </ScriptBlock>
        </ScriptContainer>
    );
};

export default IntegrationInstructionsScript;
