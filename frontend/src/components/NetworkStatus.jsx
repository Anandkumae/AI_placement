import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import './NetworkStatus.css';

const NetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="network-status-banner">
      <span className="icon-inline">
        <WifiOff size={16} />
        <span>No Internet Connection. Please check your connection.</span>
      </span>
    </div>
  );
};

export default NetworkStatus;
