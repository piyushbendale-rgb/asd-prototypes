// PROTOTYPE: fakes a signed-in session in the browser. The shell reads the user id and avatar
// initials from the `front-token` cookie and the selected site from `siteId`, exactly as in the console.
import { SITE_ID, USER_ID, user } from '@/prototype/fixtures';

const buildFrontToken = () => {
    let json = JSON.stringify({ up: { sub: String(USER_ID), exp: 4102444800, firstName: user.firstName, lastName: user.lastName, email: user.email } });
    // getCookie splits on '=', so pad the JSON until its base64 has no '=' padding.
    while (json.length % 3 !== 0) json += ' ';
    return btoa(json);
};

export const seedPrototypeSession = () => {
    if (typeof document === 'undefined') return;
    const cookies = document.cookie;
    if (!cookies.includes('front-token=')) document.cookie = `front-token=${buildFrontToken()}; path=/`;
    if (!cookies.includes('siteId=')) document.cookie = `siteId=${SITE_ID}; path=/`;
};
