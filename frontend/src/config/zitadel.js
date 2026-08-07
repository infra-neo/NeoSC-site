const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

// Zitadel Cloud (NeoGuard) — primary identity provider
export const ZITADEL_CLOUD_CONFIG = {
  provider_key: 'zitadel_cloud',
  authority: '"https://neosc-8vmsts.us1.zitadel.cloud',
  client_id: '385202100415497732',
  redirect_uri: `${BACKEND_URL}/auth/callback`,
  scope: 'openid profile email urn:zitadel:iam:org:project:roles',
  authorization_endpoint: 'https://neosc-8vmsts.us1.zitadel.cloud/oauth/v2/authorize',
};
