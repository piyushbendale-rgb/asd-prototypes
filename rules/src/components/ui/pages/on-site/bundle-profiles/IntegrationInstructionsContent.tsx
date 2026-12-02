import React from 'react';
import Typography from '@/components/ui/common/elements/layout/Typography';
import MenuItem from '@/components/ui/common/elements/navigation/Menu/MenuItem';
import { RootState, useTranslation, useAppSelector, useAppDispatch } from '@/store';
import StandardSelect from '@/components/ui/common/elements/input/Select/StandardSelect';
import { setIntegrationInstructionsAction } from '@/store/bundle-recommendation-editor/action';
import IntegrationInstructionsScript from '@/components/ui/pages/on-site/bundle-profiles/IntegrationInstructionsScript';
import { IntegrationTypeContainer, IntegrationTypeCard } from '@/components/ui/pages/on-site/bundle-profiles/styles/IntegrationInstructionsContent.style';

const PROFILE_POSITIONS = [2, 3, 4, 5, 6, 7, 8, 9, 10];

const IntegrationInstructionsContent: React.FC<{}> = () => {
    const dispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { profilePosition, position, showScript } = useAppSelector((state: RootState) => state.bundleRecommendationEditorState.integrationInstructions);

    return (
        <>
            {showScript
                ? <IntegrationInstructionsScript />
                : <IntegrationTypeContainer>
                    <Typography>{translations.bundleProfiles!.integrationProfileInformation}</Typography>
                    <IntegrationTypeCard
                        selected={profilePosition === 'first'}
                        onClick={() => dispatch(setIntegrationInstructionsAction({ profilePosition: 'first' }))}
                    >
                        {translations.bundleProfiles!.integrationFirstProfileTitle}
                        <Typography>
                            {translations.bundleProfiles!.integrationFirstProfileDescription}
                        </Typography>
                    </IntegrationTypeCard>

                    <IntegrationTypeCard
                        selected={profilePosition === 'additional'}
                        onClick={() => dispatch(setIntegrationInstructionsAction({ profilePosition: 'additional' }))}
                    >
                        {translations.bundleProfiles!.integrationAdditionalProfileTitle}
                        <Typography>
                            {translations.bundleProfiles!.integrationAdditionalProfileDescription}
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
                                placeholder={translations.bundleProfiles!.integrationPositionPlaceholder}
                                renderValue={(selected) => selected || translations.bundleProfiles!.integrationPositionPlaceholder}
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
