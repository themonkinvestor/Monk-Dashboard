export type MetaGraphConfig = {
  appId?: string;
  appSecret?: string;
  accessToken: string;
  facebookPageId?: string;
  instagramBusinessId?: string;
  graphVersion: string;
};

export function getMetaGraphConfig(
  env: NodeJS.ProcessEnv = process.env,
): MetaGraphConfig {
  if (!env.META_ACCESS_TOKEN) {
    throw new Error("META_ACCESS_TOKEN is required for Meta Graph API access.");
  }

  return {
    appId: env.META_APP_ID,
    appSecret: env.META_APP_SECRET,
    accessToken: env.META_ACCESS_TOKEN,
    facebookPageId: env.FACEBOOK_PAGE_ID,
    instagramBusinessId: env.INSTAGRAM_BUSINESS_ID,
    graphVersion: "v20.0",
  };
}

export function buildMetaGraphUrl(
  path: string,
  params: Record<string, string | number | undefined>,
  graphVersion = "v20.0",
) {
  const url = new URL(`https://graph.facebook.com/${graphVersion}/${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}
