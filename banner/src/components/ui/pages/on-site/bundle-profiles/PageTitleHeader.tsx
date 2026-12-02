import React from 'react';
import { RootState, useAppDispatch, useAppSelector, useTranslation } from '@/store';
import { openDiscardDialogWhenClickedOnNameAction } from '@/store/bundle-recommendation-profiles/action';
import { ProfileHeader, PlacementAndType } from '@/components/ui/pages/on-site/bundle-profiles/styles/PageTitleHeader.style';

const PageTitleHeader: React.FC = () => {
    const { translations } = useTranslation();
    const dispatch = useAppDispatch();
    const { currentRecommendation, profileEditorFormState } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);
    const { editorHeaderValues } = useAppSelector((state: RootState) => state.bundleRecommendationEditorState);

    const handleClick = () => {
        if (profileEditorFormState.mode !== 'edit') {
            dispatch(openDiscardDialogWhenClickedOnNameAction());
        }
    };

    return (
        <ProfileHeader>
            <PlacementAndType
                disabled={!!currentRecommendation}
                onClick={handleClick}
            >
                {
                    [
                        editorHeaderValues?.placement && translations.bundleProfiles![`placementOptions-${editorHeaderValues.placement}`],
                        editorHeaderValues?.recType && translations.bundleProfiles![`recTypes-${editorHeaderValues.recType}`],
                        editorHeaderValues?.trendingType && translations.bundleProfiles![`trendingType-${editorHeaderValues.trendingType}`],
                        editorHeaderValues?.customType && translations.bundleProfiles![`customType-${editorHeaderValues.customType}`],
                    ]
                        .filter(Boolean)
                        .join(', ')
                }
            </PlacementAndType>
        </ProfileHeader>
    );
};

export default PageTitleHeader;
