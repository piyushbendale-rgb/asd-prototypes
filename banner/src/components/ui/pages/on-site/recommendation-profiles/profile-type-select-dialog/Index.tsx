import { setFormAction } from '@/store/site-recommendation-profiles/action';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import { Dialog } from '@/components/ui/pages/on-site/recommendation-profiles/profile-type-select-dialog/styles/Index.style';
import ProfileTypeSelectForm from '@/components/ui/pages/on-site/recommendation-profiles/profile-type-select-dialog/ProfileTypeSelectForm';

const ProfileTypeSelectDialog: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { selectProfileFormState } = useAppSelector((state: RootState) => state.siteRecommendationProfilesState);

    return (
        <Dialog
            open={selectProfileFormState.open}
            onClose={() => {
                appDispatch(
                    selectProfileFormState.edited
                        ? setFormAction({ type: 'OPEN_SELECT_PROFILE_FORM_DISCARD_DIALOG' })
                        : setFormAction({ type: 'CLOSE_SELECT_PROFILE_FORM' })
                );
            }}
            title={translations.recommendationProfiles!.createFormCreateTitle}
        >
            <ProfileTypeSelectForm />
        </Dialog>
    );
};

export default ProfileTypeSelectDialog;
