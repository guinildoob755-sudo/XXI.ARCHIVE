import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './config';

export function createUserProfile(uid, { displayName, email }) {
  return setDoc(doc(db, 'users', uid), {
    displayName,
    email,
    createdAt: serverTimestamp(),
  });
}