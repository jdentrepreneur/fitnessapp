import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setUser, setLoading, setError, clearUser } from '@/store/authSlice';
import { onAuthChange, getCurrentUserDoc, signIn as svcSignIn, signOut as svcSignOut, signUp as svcSignUp } from '@/services/authService';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((s) => s.auth);

  useEffect(() => {
    dispatch(setLoading(true));
    // Fallback: if auth state never fires (emulator not ready), stop loading after 3s
    const fallback = setTimeout(() => dispatch(setLoading(false)), 1500);
    const unsubscribe = onAuthChange(async (firebaseUser) => {
      clearTimeout(fallback);
      if (firebaseUser) {
        try {
          const profile = await getCurrentUserDoc(firebaseUser.uid);
          dispatch(setUser({ uid: firebaseUser.uid, email: firebaseUser.email, ...profile }));
        } catch (e) {
          dispatch(setError(e.message));
        }
      } else {
        dispatch(clearUser());
      }
    });
    return () => { unsubscribe(); clearTimeout(fallback); };
  }, [dispatch]);

  const signIn = async (email, password) => {
    dispatch(setLoading(true));
    try {
      await svcSignIn(email, password);
    } catch (e) {
      dispatch(setError(e.message));
      dispatch(setLoading(false));
      throw e;
    }
  };

  const signUp = async (email, password, profile) => {
    dispatch(setLoading(true));
    try {
      await svcSignUp(email, password, profile);
    } catch (e) {
      dispatch(setError(e.message));
      dispatch(setLoading(false));
      throw e;
    }
  };

  const signOut = async () => {
    await svcSignOut();
    dispatch(clearUser());
  };

  return { user, loading, error, signIn, signOut, signUp };
};
