'use client';
/**
 * @fileOverview A central event emitter for Firebase errors.
 */

import { EventEmitter } from 'events';

export const errorEmitter = new EventEmitter();
