import React, { useMemo } from 'react';
import Link from '@/components/ui/common/link/Index';
import Box from '@/components/ui/common/elements/layout/Box';
import ImplementationType from '@/enums/implementation-type';
import Button from '@/components/ui/common/elements/input/Button/Index';
import SearchConfigurationName from '@/enums/search-configuration-name';
import ReplaceStringKeyword from '@/components/ui/common/replace-string-keyword/Index';
import { RootState, useTranslation, useAppSelector, useAppDispatch, useSearchConfigurations } from '@/store';
import { resetIntegrationInstructionsAction, setIntegrationInstructionsAction } from '@/store/site-recommendation-editor/action';
import IntegrationInstructionsContent from '@/components/ui/pages/on-site/recommendation-profiles/IntegrationInstructionsContent';
import { ButtonContainer, Note } from '@/components/ui/pages/on-site/recommendation-profiles/styles/IntegrationInstructionsForm.style';

const links: Record<string, string> = {
    'Snap': 'https://athoscommerce.github.io/snap/snap-recommendations-integration',
    'v3': 'https://searchspring.github.io/snap/#/integration-legacy-recommendations',
    'API': 'https://docs.athoscommerce.com/docs/getting-started-welcome',
};

const IntegrationInstructionsForm: React.FC<{}> = () => {
    const dispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { searchConfigurations } = useSearchConfigurations();
    const { profilePosition, position, showScript } = useAppSelector((state: RootState) => state.siteRecommendationEditorState.integrationInstructions);

    const implementationType = searchConfigurations?.[SearchConfigurationName.IMPLEMENTATION_TYPE];
    const implementationTypeValues = useMemo(() => {
        if (implementationType?.value?.trim()) {
            try {
                return JSON.parse(implementationType.value);
            } catch (_err) {
                return [implementationType.value];
            }
        }
        return [];
    }, [implementationType]);

    const isSnapSite = implementationTypeValues.some((value: string) =>
        value === ImplementationType.SNAP || value === ImplementationType.SNAP_TEMPLATES);

    return (
        <>
            {!implementationTypeValues.length &&
                <Note>
                    {translations.recommendationProfiles!.integrationInstructionsNoImplementationTypeNote}
                </Note>
            }

            {isSnapSite && <IntegrationInstructionsContent />}

            {!isSnapSite
                && implementationTypeValues.length > 0
                && <Box sx={{ px: '24px' }}>
                    <ul>
                        {implementationTypeValues.map((value: string) => (
                            links[value]
                                ? <li key={value}>
                                    <ReplaceStringKeyword
                                        inputText={translations.recommendationProfiles!.integrationInstructionsForIntegrationTypeWithLink.replace('___integrationType___', value)}
                                        searchText='___clickhere___'
                                    >
                                        <Box sx={{ display: 'inline-block' }}>
                                            <Link
                                                href={links[value]}
                                                target='_blank'
                                                label={translations.recommendationProfiles!.clickHere}
                                            />
                                        </Box>
                                    </ReplaceStringKeyword>
                                </li>
                                :
                                <li key={value}>
                                    {translations.recommendationProfiles!.integrationInstructionsForIntegrationTypeWithoutLink.replace('___integrationType___', value)}
                                </li>
                        ))}
                    </ul>
                </Box>
            }
            {isSnapSite
                && <ButtonContainer>
                    <Button
                        variant='outlined'
                        onClick={() => dispatch(resetIntegrationInstructionsAction())}
                        data-automationtestid='form-integrationcancelbutton'
                    >
                        {translations.recommendationProfiles!.cancelButtonLabel}
                    </Button>

                    {!showScript &&
                        <Button
                            variant='contained'
                            disabled={!profilePosition || (profilePosition === 'additional' && !position)}
                            onClick={() => dispatch(setIntegrationInstructionsAction({ showScript: true }))}
                            data-automationtestid='form-integrationnextbutton'
                        >
                            {translations.recommendationProfiles!.nextButtonLabel}
                        </Button>
                    }

                    {showScript &&
                        <Button
                            variant='contained'
                            onClick={() => dispatch(resetIntegrationInstructionsAction())}
                            data-automationtestid='form-integrationdonebutton'
                        >
                            {translations.recommendationProfiles!.doneButtonLabel}
                        </Button>
                    }
                </ButtonContainer>
            }
        </>
    );
};

export default IntegrationInstructionsForm;
