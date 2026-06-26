import { useEffect, useState } from 'react';
import { subscribeProfile } from '../firebase/firestore';

export const useProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeProfile((data) => {
      setProfile(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  return { profile, loading };
};
