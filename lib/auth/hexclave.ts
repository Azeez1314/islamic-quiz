import { HexclaveServerApp } from '@hexclave/next';

export const hexclaveServerApp = new HexclaveServerApp({
  tokenStore: 'nextjs-cookie',
  // use the Next router for redirects; the default touches `window` during SSR
  redirectMethod: 'nextjs',
  urls: {
    handler: '/handler',
    signIn: '/login',
    signUp: '/signup',
    afterSignIn: '/quiz',
    afterSignUp: '/quiz',
    afterSignOut: '/',
    home: '/',
  },
});
