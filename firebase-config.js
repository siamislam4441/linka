// ⚠️ আপনার Firebase Console (Project Settings > Your apps) থেকে পাওয়া তথ্য এখানে বসান।
// মনে রাখবেন: Firebase Web API Key ক্লায়েন্ট সাইডে (frontend) থাকা স্বাভাবিক এবং নিরাপদ,
// তবে আসল নিরাপত্তা নিশ্চিত করতে firestore.rules এবং Firebase Authentication ব্যবহার করতে হবে।

export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// আপনার অ্যাডমিন ইমেইল (যাতে শুধু এই ইমেইল থেকেই অ্যাডমিন প্যানেলে অ্যাক্সেস পাওয়া যায়)
export const ADMIN_EMAILS = [
  "admin@example.com"
];
