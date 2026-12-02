import { useRouter } from 'next/router';
import { useAppDispatch } from '@/store';
import React, { useEffect } from 'react';
import { SecretKey } from '@/enums/SecretKey';
import { getSafeCallbackPath } from '@/utils/url';
import { getUserForIdAction } from '@/store/users/action';
import { setLocalStorageItem } from '@/utils/localStorage';
import { isUserflowEnabled } from '@/utils/userflow/enabled';
import { getSecretByKeyAction } from '@/store/secrets/action';
import { broadcastMessage } from '@/hooks/useBroadcastChannel';
import { isChurnZeroEnabled } from '@/utils/churnzero/enabled';
import { initializeUserFlowAction } from '@/store/user-flow/action';
import { getTranslationsAction } from '@/store/translations/action';
import { initializeChurnZeroAction } from '@/store/churn-zero/action';

const PageContent: React.FC = () => {
    const router = useRouter();
    const { callbackUrl } = router.query;
    const appDispatch = useAppDispatch();

    useEffect(() => {
        const initAfterSSOLogin = async () => {
            try {
                await appDispatch(getUserForIdAction());
                await appDispatch(getTranslationsAction());
                setLocalStorageItem('SignedIn', true);
                broadcastMessage('SUCCESSFUL_SIGNIN');
                await appDispatch(getSecretByKeyAction(SecretKey.SERVICE_PLANS_CHARGEBEE_COMPANY_ID));
                if (isUserflowEnabled()) appDispatch(initializeUserFlowAction('GOOGLE_SIGN_IN'));
                if (isChurnZeroEnabled()) appDispatch(initializeChurnZeroAction('GOOGLE_SIGN_IN'));
                router.push(getSafeCallbackPath(callbackUrl as string | undefined, window.location.origin));
            } catch (error) { }
        };
        initAfterSSOLogin();
    }, [appDispatch, callbackUrl, router]);

    return (
        <></>
    );
};

export default PageContent;
