// Google OAuth Helper
export const initGoogleAuth = () => {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  if (!clientId) {
    console.error('VITE_GOOGLE_CLIENT_ID not configured');
    return;
  }

  // Load Google Sign-In library
  const script = document.getElementById('google-oauth');
  if (!script) {
    const googleScript = document.createElement('script');
    googleScript.id = 'google-oauth';
    googleScript.src = 'https://accounts.google.com/gsi/client';
    googleScript.async = true;
    googleScript.defer = true;
    document.body.appendChild(googleScript);
  }
};

export const openGoogleAuth = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId) {
      reject(new Error('Google Client ID not configured'));
      return;
    }

    // Sử dụng Google Sign-In library
    if (typeof (window as any).google === 'undefined') {
      reject(new Error('Google Sign-In library not loaded'));
      return;
    }

    (window as any).google.accounts.id.initialize({
      client_id: clientId,
      callback: (response: any) => {
        if (response.credential) {
          resolve(response.credential); // JWT token
        } else {
          reject(new Error('No credential received'));
        }
      },
    });

    (window as any).google.accounts.id.prompt((notification: any) => {
      if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
        // Fallback: trigger click for manual sign-in
        (window as any).google.accounts.id.renderButton(
          document.createElement('div'),
          { theme: 'outline', size: 'large' }
        );
      }
    });
  });
};

// Facebook OAuth Helper
export const initFacebookAuth = () => {
  const appId = import.meta.env.VITE_FACEBOOK_APP_ID;
  if (!appId) {
    console.error('VITE_FACEBOOK_APP_ID not configured');
    return;
  }

  // Load Facebook SDK
  if (!(window as any).fbAsyncInit) {
    (window as any).fbAsyncInit = function () {
      (window as any).FB.init({
        appId: appId,
        xfbml: true,
        version: 'v19.0',
      });
    };

    const script = document.getElementById('facebook-sdk');
    if (!script) {
      const fbScript = document.createElement('script');
      fbScript.id = 'facebook-sdk';
      fbScript.src = 'https://connect.facebook.net/en_US/sdk.js';
      fbScript.async = true;
      fbScript.defer = true;
      document.body.appendChild(fbScript);
    }
  }
};

export const openFacebookAuth = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    const appId = import.meta.env.VITE_FACEBOOK_APP_ID;
    if (!appId) {
      reject(new Error('Facebook App ID not configured'));
      return;
    }

    if (typeof (window as any).FB === 'undefined') {
      reject(new Error('Facebook SDK not loaded'));
      return;
    }

    (window as any).FB.login(
      (response: any) => {
        if (response.authResponse) {
          const { accessToken } = response.authResponse;
          resolve(accessToken);
        } else {
          reject(new Error('Login failed'));
        }
      },
      { scope: 'public_profile,email' }
    );
  });
};
