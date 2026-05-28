// Authentication Manager with Firebase
import { 
  auth, 
  db, 
  googleProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  onAuthStateChanged,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp,
  collection,
  query,
  orderBy,
  limit,
  getDocs
} from './firebase-config.js';

// Current user state
let currentUser = null;
let currentUserData = null;
let authListeners = [];

// Create user document in Firestore
async function createUserDocument(user, displayName = null) {
  const userRef = doc(db, "users", user.uid);
  const userDoc = await getDoc(userRef);

  if (!userDoc.exists()) {
    const newUserData = {
      uid: user.uid,
      email: user.email,
      displayName: displayName || user.displayName || "Language Learner",
      photoURL: user.photoURL || null,
      xp: 0,
      level: 1,
      streak: 0,
      totalLessons: 0,
      totalPracticeMinutes: 0,
      achievements: ["welcome"],
      preferredLanguage: "english",
      languageProgress: {},
      lessonsCompleted: [],
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp()
    };
    await setDoc(userRef, newUserData);
    console.log("[SpeakSmart] Created new user document");
    return newUserData;
  } else {
    // Update last login
    await updateDoc(userRef, { lastLoginAt: serverTimestamp() });
    console.log("[SpeakSmart] User document exists, updated last login");
    return userDoc.data();
  }
}

// Sign up with email and password
export async function signUpWithEmail(email, password, displayName) {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName });
    const userData = await createUserDocument(result.user, displayName);
    return { success: true, user: result.user, userData };
  } catch (error) {
    console.error("[SpeakSmart] Sign up error:", error);
    return { success: false, error: getErrorMessage(error.code) };
  }
}

// Sign in with email and password
export async function signInWithEmail(email, password) {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const userData = await createUserDocument(result.user);
    return { success: true, user: result.user, userData };
  } catch (error) {
    console.error("[SpeakSmart] Sign in error:", error);
    return { success: false, error: getErrorMessage(error.code) };
  }
}

// Sign in with Google
export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const userData = await createUserDocument(result.user);
    console.log("[SpeakSmart] Google sign in successful:", result.user.email);
    return { success: true, user: result.user, userData };
  } catch (error) {
    console.error("[SpeakSmart] Google sign in error:", error);
    return { success: false, error: getErrorMessage(error.code) };
  }
}

// Sign out
export async function logOut() {
  try {
    await signOut(auth);
    currentUser = null;
    currentUserData = null;
    console.log("[SpeakSmart] User signed out");
    return { success: true };
  } catch (error) {
    console.error("[SpeakSmart] Sign out error:", error);
    return { success: false, error: error.message };
  }
}

// Get user data from Firestore
export async function getUserData(uid) {
  try {
    const userDoc = await getDoc(doc(db, "users", uid));
    if (userDoc.exists()) {
      return userDoc.data();
    }
    return null;
  } catch (error) {
    console.error("[SpeakSmart] Get user data error:", error);
    return null;
  }
}

// Update user data in Firestore
export async function updateUserData(uid, updates) {
  try {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, updates);
    console.log("[SpeakSmart] User data updated");
    return { success: true };
  } catch (error) {
    console.error("[SpeakSmart] Update user data error:", error);
    return { success: false, error: error.message };
  }
}

// Add XP to user
export async function addXP(uid, xpAmount) {
  try {
    const userRef = doc(db, "users", uid);
    const userDoc = await getDoc(userRef);
    
    if (userDoc.exists()) {
      const userData = userDoc.data();
      const newXP = (userData.xp || 0) + xpAmount;
      const newLevel = Math.floor(newXP / 500) + 1;
      
      await updateDoc(userRef, {
        xp: newXP,
        level: newLevel
      });
      
      // Also update leaderboard
      await updateLeaderboard(uid, userData.displayName, newXP, newLevel, userData.streak || 0, userData.photoURL);
      
      return { success: true, newXP, newLevel };
    }
    return { success: false, error: "User not found" };
  } catch (error) {
    console.error("[SpeakSmart] Add XP error:", error);
    return { success: false, error: error.message };
  }
}

// Update leaderboard entry
export async function updateLeaderboard(uid, displayName, xp, level, streak, photoURL = null) {
  try {
    const leaderboardRef = doc(db, "leaderboard", uid);
    await setDoc(leaderboardRef, {
      uid,
      displayName: displayName || "Language Learner",
      xp,
      level,
      streak,
      photoURL,
      updatedAt: serverTimestamp()
    }, { merge: true });
    console.log("[SpeakSmart] Leaderboard updated for:", displayName);
    return { success: true };
  } catch (error) {
    console.error("[SpeakSmart] Update leaderboard error:", error);
    return { success: false, error: error.message };
  }
}

// Get leaderboard data
export async function getLeaderboard(limitCount = 50) {
  try {
    const leaderboardRef = collection(db, "leaderboard");
    const q = query(leaderboardRef, orderBy("xp", "desc"), limit(limitCount));
    const snapshot = await getDocs(q);
    
    const leaderboard = [];
    let rank = 1;
    snapshot.forEach((doc) => {
      leaderboard.push({
        rank: rank++,
        ...doc.data()
      });
    });
    
    console.log("[SpeakSmart] Loaded leaderboard with", leaderboard.length, "entries");
    return leaderboard;
  } catch (error) {
    console.error("[SpeakSmart] Get leaderboard error:", error);
    return [];
  }
}

// Save lesson progress
export async function saveLessonProgress(uid, lessonId, score, xpEarned) {
  try {
    const userRef = doc(db, "users", uid);
    const userDoc = await getDoc(userRef);
    
    if (userDoc.exists()) {
      const userData = userDoc.data();
      const lessonsCompleted = userData.lessonsCompleted || [];
      
      if (!lessonsCompleted.includes(lessonId)) {
        lessonsCompleted.push(lessonId);
      }
      
      await updateDoc(userRef, {
        lessonsCompleted,
        totalLessons: lessonsCompleted.length
      });
      
      // Add XP
      await addXP(uid, xpEarned);
      
      // Save to lesson history
      const historyRef = collection(db, "users", uid, "lessonHistory");
      await setDoc(doc(historyRef, `${lessonId}_${Date.now()}`), {
        lessonId,
        score,
        xpEarned,
        completedAt: serverTimestamp()
      });
      
      return { success: true };
    }
    return { success: false, error: "User not found" };
  } catch (error) {
    console.error("[SpeakSmart] Save lesson progress error:", error);
    return { success: false, error: error.message };
  }
}

// Save practice session
export async function savePracticeSession(uid, languageId, duration, score) {
  try {
    const userRef = doc(db, "users", uid);
    const userDoc = await getDoc(userRef);
    
    if (userDoc.exists()) {
      const userData = userDoc.data();
      const languageProgress = userData.languageProgress || {};
      
      if (!languageProgress[languageId]) {
        languageProgress[languageId] = {
          totalMinutes: 0,
          sessionsCount: 0,
          averageScore: 0,
          lastPracticed: null
        };
      }
      
      const langData = languageProgress[languageId];
      const newTotalMinutes = langData.totalMinutes + duration;
      const newSessionsCount = langData.sessionsCount + 1;
      const newAverageScore = ((langData.averageScore * langData.sessionsCount) + score) / newSessionsCount;
      
      languageProgress[languageId] = {
        totalMinutes: newTotalMinutes,
        sessionsCount: newSessionsCount,
        averageScore: Math.round(newAverageScore),
        lastPracticed: serverTimestamp()
      };
      
      const totalPracticeMinutes = (userData.totalPracticeMinutes || 0) + duration;
      
      await updateDoc(userRef, {
        languageProgress,
        totalPracticeMinutes
      });
      
      // Add XP based on duration and score
      const xpEarned = Math.round((duration * 5) + (score / 10));
      await addXP(uid, xpEarned);
      
      return { success: true, xpEarned };
    }
    return { success: false, error: "User not found" };
  } catch (error) {
    console.error("[SpeakSmart] Save practice session error:", error);
    return { success: false, error: error.message };
  }
}

// Get error message from Firebase error code
function getErrorMessage(code) {
  const messages = {
    'auth/email-already-in-use': 'This email is already registered. Please sign in instead.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/operation-not-allowed': 'This sign-in method is not enabled.',
    'auth/weak-password': 'Password is too weak. Please use at least 6 characters.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/invalid-credential': 'Invalid email or password. Please try again.',
    'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
    'auth/popup-closed-by-user': 'Sign-in popup was closed. Please try again.',
    'auth/cancelled-popup-request': 'Sign-in was cancelled. Please try again.',
    'auth/popup-blocked': 'Sign-in popup was blocked. Please allow popups for this site.'
  };
  return messages[code] || 'An error occurred. Please try again.';
}

// Initialize auth state listener
export function initAuthListener(callback) {
  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    if (user) {
      currentUserData = await getUserData(user.uid);
      console.log("[SpeakSmart] Auth state: User signed in:", user.email);
    } else {
      currentUserData = null;
      console.log("[SpeakSmart] Auth state: No user");
    }
    if (callback) {
      callback(user, currentUserData);
    }
    // Notify all registered listeners
    authListeners.forEach(listener => listener(user, currentUserData));
  });
}

// Register auth state listener
export function onAuthChange(callback) {
  authListeners.push(callback);
}

// Get current user
export function getCurrentUser() {
  return currentUser;
}

// Get current user data
export function getCurrentUserData() {
  return currentUserData;
}

// Update navigation UI based on auth state
export function updateNavigation(user, userData) {
  const authNav = document.getElementById('auth-nav');
  const authNavMobile = document.getElementById('auth-nav-mobile');
  
  if (!authNav) return;

  if (user && userData) {
    const avatarHtml = userData.photoURL 
      ? `<img src="${userData.photoURL}" alt="${userData.displayName}" class="w-8 h-8 rounded-full object-cover" crossorigin="anonymous" referrerpolicy="no-referrer">`
      : `<span class="text-sm font-bold text-primary">${(userData.displayName || 'U').charAt(0).toUpperCase()}</span>`;
    
    authNav.innerHTML = `
      <a href="/dashboard.html" class="text-muted-foreground hover:text-foreground transition-colors">Dashboard</a>
      <a href="/profile.html" class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
          ${avatarHtml}
        </div>
      </a>
      <button id="logout-btn" class="btn btn-ghost btn-sm">Sign Out</button>
    `;
    
    document.getElementById('logout-btn')?.addEventListener('click', async () => {
      await logOut();
      window.location.href = '/';
    });

    if (authNavMobile) {
      authNavMobile.innerHTML = `
        <a href="/dashboard.html" class="block px-3 py-2 rounded-lg hover:bg-secondary transition-colors">Dashboard</a>
        <a href="/profile.html" class="block px-3 py-2 rounded-lg hover:bg-secondary transition-colors">Profile</a>
        <button id="logout-btn-mobile" class="w-full text-left px-3 py-2 rounded-lg hover:bg-secondary transition-colors text-destructive">Sign Out</button>
      `;
      
      document.getElementById('logout-btn-mobile')?.addEventListener('click', async () => {
        await logOut();
        window.location.href = '/';
      });
    }
  } else {
    authNav.innerHTML = `
      <a href="/login.html">
        <button class="btn btn-ghost">Sign In</button>
      </a>
      <a href="/register.html">
        <button class="btn btn-primary glow-sm">Get Started</button>
      </a>
    `;

    if (authNavMobile) {
      authNavMobile.innerHTML = `
        <a href="/login.html" class="block">
          <button class="w-full px-4 py-2 rounded-lg hover:bg-secondary transition-colors">Sign In</button>
        </a>
        <a href="/register.html" class="block">
          <button class="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors glow-sm">Get Started</button>
        </a>
      `;
    }
  }
}

// Require authentication - redirect to login if not authenticated
export function requireAuth() {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        window.location.href = '/login.html?redirect=' + encodeURIComponent(window.location.pathname);
      } else {
        resolve(user);
      }
    });
  });
}

// Export auth instance for direct access if needed
export { auth, db };
