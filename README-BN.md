# A.S FF TopUp — Firebase Backend Scaffold (Step 2)

এটি Firebase Cloud Functions ও Firestore security-এর প্রাথমিক কাঠামো। এটি এখনো মূল ওয়েব অ্যাপের সঙ্গে যুক্ত নয় এবং JSONBin থেকে কোনো ডেটা কপি/মুছে/পরিবর্তন করে না।

## ফাইল
- `firebase.json` — Firebase CLI configuration
- `firestore.rules` — আপাতত সব client read/write বন্ধ (deny-all)
- `functions/index.js` — authenticated health check এবং custom admin claim যাচাইয়ের health check
- `functions/package.json` — Cloud Functions dependencies (Node.js 20)

## এখনই যা করবেন না
- এই scaffold deploy করে live app চালু করবেন না।
- Firestore Rules-এ `allow read, write: if true` দেবেন না।
- মূল Step 1 ZIP-টি Public GitHub-এ দেবেন না; সেখানে পুরোনো client-side secret থাকতে পারে।
- JSONBin bin বা record মুছবেন না।
- Password, JSONBin Master Key, Telegram bot token বা service-account JSON chat/GitHub-এ পাঠাবেন না।

## পরবর্তী বাস্তব কাজ
1. বিদ্যমান JSONBin record নিরাপদ server-side পদ্ধতিতে export করে backup ও data inventory তৈরি করা।
2. Firebase Auth account mapping এবং admin custom claim নির্ধারণ করা। এই scaffold কোনো admin claim তৈরি করে না।
3. বিদ্যমান state shape যাচাই করে Firestore schema ও atomic server-side wallet/order/payment operations তৈরি করা।
4. পুরোনো ও নতুন ডেটার count, wallet total, orders, tickets ও configuration মিলিয়ে staging-এ পরীক্ষা করা।
5. সব পরীক্ষা পাসের পরেই client app switch করা; ততক্ষণ JSONBin অপরিবর্তিত থাকবে।

## নোট
`healthCheck` শুধু signed-in user's পরিচয়/claim ফেরত দেয়; এটি ব্যবসায়িক ডেটা পড়ে বা লেখে না। `adminHealthCheck` কেবল Firebase ID token-এ `admin: true` custom claim থাকলে সফল হয়। Admin claim কেবল trusted Firebase Admin SDK পরিবেশ থেকে manual/controlled process-এ দিতে হবে।
