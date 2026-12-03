import { resolveTrackingMode } from './events-core';

/**
 * Tracking configuration — importable from BOTH server and client components.
 * (Do not move this into a 'use client' module: server components would then
 * receive a client-reference proxy instead of the real value.)
 */
export const TRACKING = resolveTrackingMode(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, process.env.NEXT_PUBLIC_GTM_ID);
