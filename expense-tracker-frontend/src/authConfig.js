export const msalConfig = {
  auth: {
    clientId: "8db40b21-0d10-48d9-996a-1b38ae402a63", // Paste your Application (client) ID
    authority: "https://login.microsoftonline.com/common", // "common" allows personal accounts
    redirectUri: "http://localhost:5173",
  },
  cache: {
    cacheLocation: "sessionStorage", // Stores login info so refresh doesn't log you out
    storeAuthStateInCookie: false,
  },
};

// Scopes define what data you want to access (user's profile, email, etc.)
export const loginRequest = {
  scopes: ["User.Read"],
};