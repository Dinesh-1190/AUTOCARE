// ============================================================
// BUBU CARWORLD — Firebase Config
// Replace the placeholder values below with your actual
// Firebase project config after setting up Firebase.
// ============================================================

// ── STEP 1: Replace these with YOUR Firebase config ─────────
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID"
};

// ── Firebase initialisation (safe — won't crash if not set up) ──
let db = null;

async function initFirebase() {
  if (firebaseConfig.apiKey === "YOUR_API_KEY") return; // not configured yet
  try {
    const { initializeApp }  = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js");
    const { getFirestore, doc, getDoc, addDoc, collection, serverTimestamp }
      = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");

    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    window._fbGetDoc        = getDoc;
    window._fbDoc           = doc;
    window._fbAddDoc        = addDoc;
    window._fbCollection    = collection;
    window._fbTimestamp     = serverTimestamp;
  } catch (e) {
    console.warn("Firebase not configured:", e.message);
  }
}
initFirebase();

// ── CHECK VEHICLE STATUS ─────────────────────────────────────
export async function getVehicleStatus(referenceId) {
  if (!db) return { success: false, error: "Firebase not configured yet. Contact BUBU CARWORLD directly." };
  try {
    const snap = await window._fbGetDoc(window._fbDoc(db, "vehicle_status", referenceId.trim().toUpperCase()));
    return snap.exists() ? { success: true, data: snap.data() } : { success: false, error: "Reference ID not found." };
  } catch (e) {
    return { success: false, error: "Connection error. Please try again." };
  }
}

// ── SUBMIT ENQUIRY ───────────────────────────────────────────
export async function submitEnquiry(formData) {
  if (!db) {
    // Fallback: log to console so owner can see it; return success so UX doesn't break
    console.log("Enquiry (Firebase not set up):", formData);
    return { success: true };
  }
  try {
    await window._fbAddDoc(window._fbCollection(db, "enquiries"), {
      ...formData, submittedAt: window._fbTimestamp(), status: "new"
    });
    return { success: true };
  } catch (e) {
    return { success: false, error: e.message };
  }
}