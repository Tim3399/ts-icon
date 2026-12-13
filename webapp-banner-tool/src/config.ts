const HOSTNAME = typeof window !== "undefined" ? window.location.hostname : "";
const IS_LOCALHOST = ["localhost", "127.0.0.1", "::1", "[::1]"].includes(HOSTNAME);
const cleanBase = (value: string) => value.replace(/\/+$/, "");
const PUBLIC_API_URL = cleanBase(
    import.meta.env.VITE_PUBLIC_API_URL ?? (IS_LOCALHOST ? "http://localhost:3000" : ""),
);
const ADMIN_API_URL = cleanBase(
    import.meta.env.VITE_ADMIN_API_URL ?? (IS_LOCALHOST ? "http://localhost:3001" : "/admin-api"),
);

export const API_URL = `${ADMIN_API_URL}/images-local/`;
export const VIEW_IMAGE_URL = `${PUBLIC_API_URL}/images/`;
export const GET_IMAGE_URL = `${ADMIN_API_URL}/images-local/img-from-url`;
export const GET_CHANNELS_LIST_URL = `${ADMIN_API_URL}/images-local/channels`;
export const CHANNEL_BANNER_URLS_URL = `${ADMIN_API_URL}/images-local/channels/banner-urls`;
export const APPLY_BANNER_URLS_URL = `${ADMIN_API_URL}/images-local/channels/apply-banner-urls`;
export const SPACER_BASE_IMAGE_URL = `${ADMIN_API_URL}/images-local/spacer-base-image`;
export const CHANNEL_WALLPAPER_URL = `${ADMIN_API_URL}/images-local/channel-wallpaper`;
export const CHANNEL_WALLPAPER_PREVIEW_URL = `${ADMIN_API_URL}/images-local/channel-wallpaper/preview`;
export const CHANNEL_WALLPAPER_UNDO_URL = `${ADMIN_API_URL}/images-local/channel-wallpaper/undo`;

// Keycloak Configuration
//
// Keycloak can only be turned off when actually running on localhost (local
// development without a Keycloak instance at hand). On any other hostname,
// VITE_KEYCLOAK_ENABLED is ignored and authentication is always required.

export const KEYCLOAK_ENABLED = IS_LOCALHOST
    ? import.meta.env.VITE_KEYCLOAK_ENABLED !== "false"
    : true;
export const KEYCLOAK_URL = import.meta.env.VITE_KEYCLOAK_URL || "http://localhost:8080";
export const KEYCLOAK_REALM = import.meta.env.VITE_KEYCLOAK_REALM || "ts-icon";
export const KEYCLOAK_CLIENT_ID = import.meta.env.VITE_KEYCLOAK_CLIENT_ID || "webapp-banner-tool";

// Realm role names, matching the backend's OIDC_ADMIN_ROLE/OIDC_EDITOR_ROLE
// (config.ts) — both default to the ts-icon-* names but can be overridden
// per-deployment to match whatever roles actually exist in a given realm.
export const KEYCLOAK_ADMIN_ROLE = import.meta.env.VITE_KEYCLOAK_ADMIN_ROLE || "ts-icon-admin";
export const KEYCLOAK_EDITOR_ROLE = import.meta.env.VITE_KEYCLOAK_EDITOR_ROLE || "ts-icon-editor";
