import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = '@bruzo_has_onboarded';

export function useOnboardingStatus() {
  const [hasOnboarded, setHasOnboarded] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const value = await AsyncStorage.getItem(ONBOARDING_KEY);
        setHasOnboarded(value === 'true');
      } catch (e) {
        // Fallback to false if error
        setHasOnboarded(false);
      } finally {
        setIsLoading(false);
      }
    };
    checkStatus();
  }, []);

  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      setHasOnboarded(true);
    } catch (e) {
      console.error('Failed to save onboarding status', e);
    }
  };

  return { hasOnboarded, completeOnboarding, isLoading };
}
