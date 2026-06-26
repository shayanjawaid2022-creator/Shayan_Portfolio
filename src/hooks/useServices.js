import { useEffect, useState } from 'react';
import { subscribeServices } from '../firebase/firestore';

export const useServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeServices((data) => {
      setServices(data);
      setLoading(false);
    });
    return unsub;
  }, []);

  return { services, loading };
};
