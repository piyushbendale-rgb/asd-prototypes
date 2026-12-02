import { setFormAction } from '@/store/bundle-recommendation-profiles/action';
import { useAppDispatch, useAppSelector, RootState, useTranslation } from '@/store';
import { Dialog } from '@/components/ui/pages/on-site/bundle-profiles/profile-type-select-dialog/styles/Index.style';
import ProfileTypeSelectForm from '@/components/ui/pages/on-site/bundle-profiles/profile-type-select-dialog/ProfileTypeSelectForm';

const ProfileTypeSelectDialog: React.FC = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const { selectProfileFormState } = useAppSelector((state: RootState) => state.bundleRecommendationProfilesState);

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
            title={translations.bundleProfiles!.createFormCreateTitle}
        >
            <ProfileTypeSelectForm />
        </Dialog>
    );
};

export default ProfileTypeSelectDialog;
