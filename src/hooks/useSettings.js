import { useEffect, useState } from 'react';
import { subscribeSettings } from '../firebase/firestore';

export const useSettings = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeSettings((data) => {
      setSettings(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  return { settings, loading };
};
