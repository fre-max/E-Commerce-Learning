'use client'

import { useProfileStore } from '@/app/Candidat/Mon_Profile/_profile/_Core/useProfileStore';
import { type ReactNode, useEffect } from 'react';
import { useCVBuildStore } from './CV/CVBuildStore';
import { useTokenStore } from './Token/TokenStore';

export interface StoreProviderProps {
    children: ReactNode
    userId?: string
}

/**
 * Provider qui initialise les stores avec le userId
 * Les stores sont des singletons React, mais sont scopés par userId
 */
export const StoreProvider = ({ children, userId }: StoreProviderProps) => {
    const uid = userId || 'anon'

    // Initialiser les stores avec le userId
    useEffect(() => {
        console.log(`[StoreProvider] Initializing stores for user: ${uid}`)
        useProfileStore.getState().initialize(uid)
        useTokenStore.getState().initialize(uid)
        useCVBuildStore.getState().initialize(uid)
    }, [uid])

    return <>{children}</>
}

// --- Exports des hooks pour compatibilité ---
// Les stores sont maintenant directement importables
export { useProfileStore } from '../../app/Candidat/Mon_Profile/_profile/_Core/useProfileStore';
export { useCVBuildStore } from './CV/CVBuildStore';
export { useTokenStore } from './Token/TokenStore';

