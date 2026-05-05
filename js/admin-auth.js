/**
 * Admin authentication helpers
 * Keeps the login flow consistent across the login page and dashboard.
 */

const ADMIN_TOKEN_KEY = 'adminToken';
const ADMIN_AUTH_TIME_KEY = 'adminAuthTime';
const ADMIN_ACCESS_TOKEN_KEY = 'adminAccessToken';
const ADMIN_REFRESH_TOKEN_KEY = 'adminRefreshToken';
const ADMIN_USER_KEY = 'adminUser';
const ADMIN_DEFAULT_ROUTE = 'admin.html';

function getPreferredAdminRoute() {
    return window.location.protocol === 'file:' ? 'admin.html' : '/admin';
}

function getPreferredLoginRoute() {
    return window.location.protocol === 'file:' ? 'admin-login.html' : '/admin-login';
}

function getPreferredFormRoute() {
    return window.location.protocol === 'file:' ? 'form.html' : '/form';
}

function getPreferredHomeRoute() {
    return window.location.protocol === 'file:' ? 'index.html' : '/';
}

function isAdminAuthenticated() {
    return Boolean(sessionStorage.getItem(ADMIN_ACCESS_TOKEN_KEY));
}

function setAdminAuthenticated(sessionData) {
    sessionStorage.setItem(ADMIN_TOKEN_KEY, 'authenticated');
    sessionStorage.setItem(ADMIN_AUTH_TIME_KEY, new Date().toISOString());

    if (sessionData?.access_token) {
        sessionStorage.setItem(ADMIN_ACCESS_TOKEN_KEY, sessionData.access_token);
    }

    if (sessionData?.refresh_token) {
        sessionStorage.setItem(ADMIN_REFRESH_TOKEN_KEY, sessionData.refresh_token);
    }

    if (sessionData?.user) {
        sessionStorage.setItem(ADMIN_USER_KEY, JSON.stringify(sessionData.user));
    }
}

function clearAdminAuthenticated() {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    sessionStorage.removeItem(ADMIN_AUTH_TIME_KEY);
    sessionStorage.removeItem(ADMIN_ACCESS_TOKEN_KEY);
    sessionStorage.removeItem(ADMIN_REFRESH_TOKEN_KEY);
    sessionStorage.removeItem(ADMIN_USER_KEY);
}

function getAdminAccessToken() {
    return sessionStorage.getItem(ADMIN_ACCESS_TOKEN_KEY);
}

async function signInAdmin(email, password) {
    if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured. Please update credentials in config.js');
    }

    const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({
            email,
            password
        })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.error_description || data.msg || data.message || 'Invalid email or password');
    }

    return data;
}

async function validateAdminSession() {
    const accessToken = sessionStorage.getItem(ADMIN_ACCESS_TOKEN_KEY);

    if (!accessToken) {
        return false;
    }

    const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
        method: 'GET',
        headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${accessToken}`
        }
    });

    if (!response.ok) {
        clearAdminAuthenticated();
        return false;
    }

    return true;
}

function getAdminReturnTo() {
    const params = new URLSearchParams(window.location.search);
    const returnTo = params.get('returnTo');

    if (!returnTo) {
        return ADMIN_DEFAULT_ROUTE;
    }

    const allowedRoutes = new Set([
        'admin.html',
        'admin',
        'preview.html',
        'preview',
        'form.html',
        'form',
        'index.html',
        'index'
    ]);

    const cleanedRoute = returnTo.replace(/^\/+/, '');
    if (!allowedRoutes.has(cleanedRoute)) {
        return ADMIN_DEFAULT_ROUTE;
    }

    if (window.location.protocol === 'file:') {
        if (cleanedRoute === 'admin' || cleanedRoute === 'admin-login' || cleanedRoute === 'preview' || cleanedRoute === 'form' || cleanedRoute === 'index') {
            return `${cleanedRoute}.html`;
        }
    }

    return cleanedRoute;
}

function redirectToAdminLogin(returnTo = ADMIN_DEFAULT_ROUTE) {
    const loginRoute = getPreferredLoginRoute();
    window.location.href = `${loginRoute}?returnTo=${encodeURIComponent(returnTo)}`;
}

function redirectToAdminHome() {
    window.location.href = getPreferredAdminRoute();
}
