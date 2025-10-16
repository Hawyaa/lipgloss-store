import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService, userService } from '../firebase/services';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = authService.getCurrentUser().then(firebaseUser => {
      setUser(firebaseUser);
      
      if (firebaseUser) {
        // Load user profile from Firestore
        userService.getUserProfile(firebaseUser.uid)
          .then(profileResult => {
            if (profileResult.success) {
              setUserProfile(profileResult.profile);
            }
          });
      }
      
      setLoading(false);
    });

    return () => unsubscribe;
  }, []);

  const signUp = async (email, password, userData) => {
    const result = await authService.signUp(email, password, userData);
    if (result.success && userData) {
      // Create user profile in Firestore
      await userService.createUserProfile(result.user.uid, {
        email: result.user.email,
        name: userData.name,
        phone: userData.phone
      });
    }
    return result;
  };

  const signIn = async (email, password) => {
    return await authService.signIn(email, password);
  };

  const signOut = async () => {
    const result = await authService.signOutUser();
    if (result.success) {
      setUser(null);
      setUserProfile(null);
    }
    return result;
  };

  const value = {
    user,
    userProfile,
    loading,
    signUp,
    signIn,
    signOut
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};