A.S FF TopUp — Migration

এই ফোল্ডারে পুরোনো JSON ডেটা Firebase Firestore-এ নিরাপদে স্থানান্তরের জন্য প্রয়োজনীয় Migration Tools রাখা হবে।

Migration Files

- "validate.mjs" — Migration JSON-এর কাঠামো, রেকর্ড সংখ্যা ও প্রয়োজনীয় তথ্য যাচাই করবে।
- "import.mjs" — যাচাই সফল হলে Firestore-এ ডেটা Import করবে।

Safety Rules

1. প্রথমে Dry Run ও Validation সম্পন্ন করতে হবে।
2. বিদ্যমান Firestore ডেটা কখনো অনুমতি ছাড়া overwrite বা delete করা যাবে না।
3. পুরোনো Order ID, Status, Flags ও Transaction ID সংরক্ষণ করতে হবে।
4. পুরোনো ডেটার duplicate Transaction ID মুছে ফেলা যাবে না।
5. Password ও Password Hash Migration-এ রাখা যাবে না।
6. Firebase Service Account Key কখনো GitHub-এর কোডে প্রকাশ করা যাবে না।
7. Migration সম্পন্ন হওয়ার আগে পুরোনো JSONBin ডেটা মুছে ফেলা যাবে না।

গুরুত্বপূর্ণ: Import করার আগে Validation সফল হতে হবে এবং Backup রাখতে হবে।
