import { initializeApp } from 'firebase/app';
import { getFunctions, httpsCallable } from 'firebase/functions';

const app = initializeApp(
    getFirestoreInitializeInfos()
);

const functions = getFunctions(app);

export const createCheckoutSession = httpsCallable(functions, 'createCheckoutSession')
export const getLettersText = httpsCallable(functions, 'getLettersText')
export const getOpenAIGenerationKey = httpsCallable(functions, 'getOpenAIGenerationKey')
export const getFirestoreInitializeInfos = httpsCallable(functions, 'getFirestoreInitializeInfos')