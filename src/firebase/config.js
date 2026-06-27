import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyCyWHOscoYJaOgPfowDdEnNFplgcCmMgNc',
  authDomain: 'blog-8d186.firebaseapp.com',
  projectId: 'blog-8d186',
  storageBucket: 'blog-8d186.firebasestorage.app',
  messagingSenderId: '2583125340',
  appId: '1:2583125340:web:e5bacaf855f08042313599',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
