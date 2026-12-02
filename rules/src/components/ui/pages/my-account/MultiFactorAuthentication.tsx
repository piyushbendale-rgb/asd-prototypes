import { Box } from '@mui/material';
import React, { useState } from 'react';
import { MfaType } from '@/enums/mfa-type';
import { updateMFATypeAction } from '@/store/users/action';
import { openSnackbarAction } from '@/store/snackbar/action';
import { ProcessedError } from '@/store/responseHandling/action';
import Switch from '@/components/ui/common/elements/input/Switch';
import PageContentLayout from '@/components/ui/common/page-content-layout/Index';
import { RootState, useAppSelector, useAppDispatch, useTranslation } from '@/store';
import PageSkeleton, { skeletonType } from '@/components/ui/common/loader/page-skeleton/Index';
import { SwitchBox, SectionTitle, Section, SectionSubTitle, Container, Content } from '@/components/ui/pages/my-account/styles/MultiFactorAuthentication.style';

const MultiFactorAuthentication = () => {
    const appDispatch = useAppDispatch();
    const { translations } = useTranslation();
    const [loadingTypes, setLoadingTypes] = useState(false);
    const { isLoading, myAccountUser } = useAppSelector((state: RootState) => state.usersState);
    const isEnabled = myAccountUser?.mfaType === MfaType.EMAIL;

    const handleChange = async (
        event: React.ChangeEvent<HTMLInputElement>
    ): Promise<void> => {
        setLoadingTypes(true);
        const nextMfaType = event.target.checked
            ? [MfaType.EMAIL]
            : [MfaType.NONE];
        try {
            await appDispatch(updateMFATypeAction(nextMfaType));
        } catch (error) {
            const { errorStringSet } = error as ProcessedError;
            appDispatch(openSnackbarAction('error', errorStringSet));
        } finally {
            setLoadingTypes(false);
        }
    };

    return (
        <PageContentLayout>
            <PageSkeleton
                loading={isLoading}
                type={skeletonType.TABLE_WITH_SEARCH_SKELETON}
            >
                <Container>
                    <Content>
                        <Section>
                            <SwitchBox sx={{ border: 'none' }}>
                                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                    <SectionTitle>{translations.myAccount!.multiFactorAuthenticationSectionTitle}</SectionTitle>
                                    <SectionSubTitle>{translations.myAccount!.multiFactorAuthenticationSectionSubTitle}</SectionSubTitle>
                                </Box>
                                <Box sx={{ p: 1.5 }}>
                                    <Switch
                                        labelPlacement='start'
                                        id='enable-mfa'
                                        checked={isEnabled}
                                        isLoading={loadingTypes}
                                        onChange={handleChange}
                                    />
                                </Box>
                            </SwitchBox>
                        </Section>
                    </Content>
                </Container>
            </PageSkeleton>
        </PageContentLayout>
    );
};

export default MultiFactorAuthentication;
