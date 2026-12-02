import React from 'react';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import { RootState, useTranslation, useAppSelector, useAppDispatch } from '@/store';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { setIntegrationInstructionsAction } from '@/store/site-recommendation-editor/action';
import IntegrationInstructionsScript from '@/components/ui/pages/on-site/recommendation-profiles/IntegrationInstructionsScript';
import { IntegrationTypeContainer, IntegrationTypeCard } from '@/components/ui/pages/on-site/recommendation-profiles/styles/IntegrationInstructionsContent.style';

const PROFILE_POSITIONS = [2, 3, 4, 5, 6, 7, 8, 9, 10];

const IntegrationInstructionsContent: React.FC<{}> = () => {
    const dispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { profilePosition, position, showScript } = useAppSelector((state: RootState) => state.siteRecommendationEditorState.integrationInstructions);

    return (
        <>
            {showScript
                ? <IntegrationInstructionsScript />
                : <IntegrationTypeContainer>
                    <Typography>{translations.recommendationProfiles!.integrationProfileInformation}</Typography>
                    <IntegrationTypeCard
                        selected={profilePosition === 'first'}
                        onClick={() => dispatch(setIntegrationInstructionsAction({ profilePosition: 'first' }))}
                    >
                        {translations.recommendationProfiles!.integrationFirstProfileTitle}
                        <Typography>
                            {translations.recommendationProfiles!.integrationFirstProfileDescription}
                        </Typography>
                    </IntegrationTypeCard>

                    <IntegrationTypeCard
                        selected={profilePosition === 'additional'}
                        onClick={() => dispatch(setIntegrationInstructionsAction({ profilePosition: 'additional' }))}
                    >
                        {translations.recommendationProfiles!.integrationAdditionalProfileTitle}
                        <Typography>
                            {translations.recommendationProfiles!.integrationAdditionalProfileDescription}
                        </Typography>

                        {profilePosition === 'additional'
                            && <StandardSelect
                                fullWidth
                                displayEmpty
                                size='small'
                                variant='outlined'
                                name='profilePosition'
                                value={position}
                                onChange={(event: any) => dispatch(setIntegrationInstructionsAction({
                                    position: Number(event.target.value)
                                }))}
                                renderValue={(selected) => selected || translations.recommendationProfiles!.integrationPositionPlaceholder}
                                data-automationtestid='form-integrationpositiondropdown'
                            >
                                {PROFILE_POSITIONS.map(value => (
                                    <MenuItem key={value} value={value}>
                                        {value}
                                    </MenuItem>
                                ))}
                            </StandardSelect>
                        }
                    </IntegrationTypeCard>
                </IntegrationTypeContainer>
            }
        </>
    );
};

export default IntegrationInstructionsContent;
