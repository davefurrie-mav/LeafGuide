'use client';

/**
 * @fileOverview Barrel file for Firebase functionality.
 * Breaks circular dependencies by re-exporting from provider and hooks.
 */

export * from './provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
