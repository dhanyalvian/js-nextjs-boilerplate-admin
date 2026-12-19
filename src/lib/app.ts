//- src lib/app.ts

export const getAppConfig = () => {
  return {
    appName: process.env.NEXT_PUBLIC_APP_NAME || "Boilerplate Admin",
    appDesc: process.env.NEXT_PUBLIC_APP_DESC || "Boilerplate Admin is a developer-first starter template for building internal tools, admin panels, and SaaS dashboards. Batteries included: auth, layout, theming, and a component library — all wired up and ready to customize.",
    appGithub: process.env.NEXT_PUBLIC_APP_GITHUB || "https://github.com/dhanyalvian/js-nextjs-boilerplate-admin",

    configApiIntEp: process.env.NEXT_PUBLIC_CONFIG_API_INT_EP || "/api/v1",
    configImageRemote: process.env.NEXT_PUBLIC_CONFIG_IMAGE_REMOTE || "https://cdn.dummyjson.com/**|https://dummyjson.com/icon/**|https://lh3.googleusercontent.com/a/**",
    configApiLimit: process.env.NEXT_PUBLIC_CONFIG_API_LIMIT || 20,
    configApiDelay: process.env.NEXT_PUBLIC_CONFIG_API_DELAY || 3000,
    configNotifTimeout: process.env.NEXT_PUBLIC_CONFIG_NOTIF_TIMEOUT || 5000,
    
    cookieAccessToken: "ba_access_token",
    cookieRefreshToken: "ba_refresh_token",
  }
}

const AppConfig = getAppConfig()
const AccessTokenKey = AppConfig.cookieAccessToken
const RefreshTokenKey = AppConfig.cookieRefreshToken

export {
  AppConfig,
  AccessTokenKey,
  RefreshTokenKey,
}
