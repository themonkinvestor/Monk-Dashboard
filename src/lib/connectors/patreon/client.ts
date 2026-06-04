export type PatreonOAuthConfig = {
  clientId: string;
  clientSecret: string;
  accessToken?: string;
  refreshToken?: string;
};

export function getPatreonOAuthConfig(
  env: NodeJS.ProcessEnv = process.env,
): PatreonOAuthConfig {
  const clientId = env.PATREON_CLIENT_ID;
  const clientSecret = env.PATREON_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Patreon OAuth requires PATREON_CLIENT_ID and PATREON_CLIENT_SECRET.");
  }

  return {
    clientId,
    clientSecret,
    accessToken: env.PATREON_ACCESS_TOKEN,
    refreshToken: env.PATREON_REFRESH_TOKEN,
  };
}

export function getPatreonAuthorizationUrl({
  clientId,
  redirectUri,
  state,
  scope = "identity identity.memberships campaigns campaigns.members",
}: {
  clientId: string;
  redirectUri: string;
  state: string;
  scope?: string;
}) {
  const params = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    redirect_uri: redirectUri,
    scope,
    state,
  });

  return `https://www.patreon.com/oauth2/authorize?${params.toString()}`;
}
