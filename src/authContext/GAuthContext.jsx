/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';

// 1️⃣ Create Context (this is just a container for data)
export const GAuthContext = createContext();

// 2️⃣ Create Provider component (this will wrap the app)
export const GAuthContextProvider = ({ children }) => {
  const tokenClientRef = useRef(null);
  const [accessToken, setAccessToken] = useState(null);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (!window.google) {
      console.error("Google API script not loaded!");
      return;
    }

    tokenClientRef.current = window.google.accounts.oauth2.initTokenClient({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
      scope:
        "https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/drive.metadata.readonly",
      callback: (response) => {
        if (response.access_token) {
          setAccessToken(response.access_token);
          setIsAuthorized(true);
          localStorage.setItem("gdriveAccessToken", response.access_token);
          toast.success("Signed in successfully!");
        }
      },
    });
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("gdriveAccessToken");
    if (stored) {
      setAccessToken(stored);
      setIsAuthorized(true);
    }
  }, []);

  const signIn = () => {
    if (tokenClientRef.current) {
      tokenClientRef.current.requestAccessToken({ prompt: "consent" });
    }
  };

  const signOut = () => {
    if (accessToken) {
      window.google.accounts.oauth2.revoke(accessToken, () => {
        setAccessToken(null);
        setIsAuthorized(false);
        localStorage.removeItem("gdriveAccessToken");
        toast.info("Signed out successfully!");
      });
    }
  };

  return (
    <GAuthContext.Provider value={{ isAuthorized, signIn, signOut, accessToken }}>
      {children}
    </GAuthContext.Provider>
  );
};
