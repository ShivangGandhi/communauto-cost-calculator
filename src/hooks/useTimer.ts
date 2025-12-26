import { useState, useEffect } from 'react';

export const useTimer = () => {
  const [tripRunning, setTripRunning] = useState(false);
  const [tripStartTime, setTripStartTime] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [tripStopped, setTripStopped] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (tripRunning && tripStartTime) {
      interval = setInterval(() => {
        setElapsedSec(Math.max(0, Math.floor((Date.now() - tripStartTime) / 1000)));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [tripRunning, tripStartTime]);

  const handleStart = () => {
    setTripRunning(true);
    setTripStartTime(Date.now());
    setTripStopped(false);
    setElapsedSec(0);
  };

  const handleStop = () => {
    setTripRunning(false);
    setTripStopped(true);
    if (tripStartTime) {
      setElapsedSec(Math.floor((Date.now() - tripStartTime) / 1000));
    }
  };

  const handleReset = () => {
    setTripRunning(false);
    setTripStopped(false);
    setTripStartTime(null);
    setElapsedSec(0);
  };

  return {
    tripRunning,
    tripStartTime,
    elapsedSec,
    tripStopped,
    handleStart,
    handleStop,
    handleReset,
  };
};