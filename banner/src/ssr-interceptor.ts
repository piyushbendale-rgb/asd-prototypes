import { Store } from '@/store';
import { roleMap } from '@/role-map';
import { UserRole } from '@/enums/user-roles';
import { getSafeCallbackPath } from '@/utils/url';
import { isAccessJwtExpired } from '@/access-jwt-expiry';
import { isFrontTOkenExpired } from '@/front-token-expiry';
import { setOrgLevelRolesAction } from '@/store/users/action';
import { setEnvConfigStateAction } from '@/store/app-config/action';
import { GetServerSidePropsContext, GetServerSidePropsResult, GetServerSideProps } from 'next';
import { billingUserRoutes, skipAuthCheckRoutes, superUserRoutes, unprotectedRoutes } from '@/routes-protection-config';

function safeCallbackUrl(callbackUrl: string | null | undefined, origin: string): string {
    const safePath = getSafeCallbackPath(callbackUrl, origin);

    // Avoid redirect loops back into public auth pages.
    const unsafePaths = ['/signin', '/forgot-password', '/change-password', '/signup-confirm'];
    const safePathname = safePath.split(/[?#]/)[0];
    if (unsafePaths.some((path) => safePathname === path || safePathname.startsWith(path + '/'))) {
        return '/';
    }

    return safePath;
}

/**
 * Wraps SSR with request/response interceptors and injects role + store setup
 */
export function withSSRInterceptors<TProps extends Record<string, unknown>>(
    store: Store,
    handler: (
        _ctx: GetServerSidePropsContext,
        _role: UserRole | null
    ) => Promise<GetServerSidePropsResult<TProps>>
): GetServerSideProps<TProps> {
    return async (
        ctx: GetServerSidePropsContext
    ): Promise<GetServerSidePropsResult<TProps>> => {
        const { resolvedUrl, req } = ctx;
        const origin = req.headers.host ? `https://${req.headers.host}` : '';

        // Early return for skipAuthCheckRoutes
        const isSkipAuthCheckRoute = skipAuthCheckRoutes.some(
            (route) => resolvedUrl.split('?')[0] === route || resolvedUrl.split('?')[0].startsWith(route + '/')
        );

        if (isSkipAuthCheckRoute) {
            return handler(ctx, null);
        }

        const accessToken = req.cookies['sAccessToken'] as string;
        const frontToken = req.cookies['front-token'] as string;
        const rkValue = req.cookies['_rk'] as string;
        //Determine role
        const role = (req.headers['x-user-role'] ?? roleMap[rkValue]) as UserRole;

        const isUnProtectedPage = unprotectedRoutes.some(
            (path) => resolvedUrl.split('?')[0] === path || resolvedUrl.split('?')[0].startsWith(path + '/')
        );

        if ((!rkValue
            || !role
            || !frontToken
            || isFrontTOkenExpired(frontToken)
            || isAccessJwtExpired(accessToken)
        ) && !isUnProtectedPage) {
            const callbackUrl = safeCallbackUrl(resolvedUrl, origin);

            ctx.res.setHeader('Set-Cookie', [
                'sAccessToken=; Path=/; HttpOnly; Max-Age=0',
                'sRefreshToken=; Path=/; HttpOnly; Max-Age=0',
                '_rk=; Path=/; HttpOnly; Max-Age=0',
                'front-token=; Path=/; HttpOnly; Max-Age=0'
            ]);

            store.dispatch(setEnvConfigStateAction(null));

            return {
                redirect: {
                    destination: `/signin?callbackUrl=${encodeURIComponent(callbackUrl)}`,
                    permanent: false,
                },
            };
        }

        if (isUnProtectedPage && accessToken && rkValue && role && frontToken) {
            const callbackUrl = new URLSearchParams(resolvedUrl.split('?')[1] ?? '').get('callbackUrl');
            const redirectUrl = safeCallbackUrl(callbackUrl, origin);

            return {
                redirect: {
                    destination: redirectUrl,
                    permanent: false,
                },
            };
        }

        const allowedRoles: UserRole[] = [];
        const pathname = resolvedUrl.split('?')[0];
        const isRouteMatch = (routes: string[]) => routes.some(path => pathname === path || pathname.startsWith(path + '/'));

        if (isRouteMatch(superUserRoutes)) {
            allowedRoles.push(UserRole.ROLE_SUPERUSER, UserRole.ROLE_DEVELOPER);
        }

        if (isRouteMatch(billingUserRoutes)) {
            allowedRoles.push(UserRole.ROLE_BILLING);
        }

        if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
            return {
                redirect: {
                    destination: '/',
                    permanent: false,
                },
            };
        }

        if (role === UserRole.ROLE_SUPERUSER || role === UserRole.ROLE_DEVELOPER) {
            store.dispatch(setEnvConfigStateAction({
                SITE_ROOT_ADMINS: process.env.SITE_ROOT_ADMINS || ''
            }));
        }

        //Store setup (example: org roles)
        store.dispatch(setOrgLevelRolesAction(role === UserRole.ROLE_SUPERUSER || role === UserRole.ROLE_DEVELOPER ? [role] : []));

        //Call original page handler
        return handler(ctx, role);
    };
}
