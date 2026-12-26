import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js'
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  deleteDoc
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js'

const firebaseConfig = {
  apiKey: 'AIzaSyBQgfnkhOMZ_aoZU8OZYlRqrq1OnetGLR0',
  authDomain: 'nexa-51bd3.firebaseapp.com',
  projectId: 'nexa-51bd3',
  storageBucket: 'nexa-51bd3.firebasestorage.app',
  messagingSenderId: '751709986051',
  appId: '1:751709986051:web:5421c870b4f615d29f5d36',
  measurementId: 'G-8FVSZR4CHN'
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getFirestore(app)
const provider = new GoogleAuthProvider()
provider.setCustomParameters({ prompt: 'select_account' })

window.NexaFirebase = {
  auth,
  signInGoogle: () => signInWithPopup(auth, provider),
  signInEmail: (email, password) => signInWithEmailAndPassword(auth, email, password),
  signUpEmail: (email, password) => createUserWithEmailAndPassword(auth, email, password),
  signOut: () => signOut(auth),
  saveChat: (uid, session) => setDoc(doc(db, 'users', uid, 'chats', session.id), session, { merge: true }),
  loadChats: async uid => {
    const snapshot = await getDocs(collection(db, 'users', uid, 'chats'))
    return snapshot.docs.map(item => item.data())
  },
  deleteChat: (uid, chatId) => deleteDoc(doc(db, 'users', uid, 'chats', chatId)),
  savePersonalInfo: (uid, personalInfo) => setDoc(doc(db, 'users', uid, 'profile', 'personal'), personalInfo, { merge: true }),
  loadPersonalInfo: async uid => {
    const snapshot = await getDoc(doc(db, 'users', uid, 'profile', 'personal'))
    return snapshot.exists() ? snapshot.data() : null
  }
}

onAuthStateChanged(auth, user => {
  window.dispatchEvent(new CustomEvent('nexa-auth-state', { detail: { user } }))
})
