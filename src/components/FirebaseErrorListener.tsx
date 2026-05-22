'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useToast } from '@/hooks/use-toast';

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handlePermissionError = (error: FirestorePermissionError) => {
      // In a real app, you might show a more user-friendly message
      // but during development this rich context is vital.
      toast({
        variant: 'destructive',
        title: 'Database Access Denied',
        description: `You don't have permission to ${error.context.operation} this data. Check your security rules for path: ${error.context.path}`,
      });
      
      // We also throw it to trigger the Next.js error overlay in development
      if (process.env.NODE_ENV === 'development') {
        console.error('Contextual Security Rule Error:', error.context);
      }
    };

    errorEmitter.on('permission-error', handlePermissionError);
    return () => {
      errorEmitter.off('permission-error', handlePermissionError);
    };
  }, [toast]);

  return null;
}
