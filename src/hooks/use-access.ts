'use client';

import { useState, useEffect } from 'react';
import { accessCodeService } from '@/services/access-code.service';

export function useAccess() {
  const [isPassed, setIsPassed] = useState<boolean | null>(null);

  useEffect(() => {
    setIsPassed(accessCodeService.isGatePassed());
  }, []);

  const validate = async (code: string) => {
    const result = await accessCodeService.validateCode(code);
    if (result) setIsPassed(true);
    return result;
  };

  const reset = () => {
    accessCodeService.resetGate();
    setIsPassed(false);
  };

  return { isPassed, validate, reset };
}
