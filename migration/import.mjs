
import fs from "node:fs";

const filePath = process.argv[2] || "./migration.json";

function stop(message) {
  console.error(`❌ IMPORT STOPPED: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(filePath)) {
  stop(`Migration JSON পাওয়া যায়নি: ${filePath}`);
}

let data;

try {
  data = JSON.parse(fs.readFileSync(filePath, "utf8"));
} catch (error) {
  stop(`JSON পড়তে সমস্যা: ${error.message}`);
}

const requiredArrays = [
  "orders",
  "users",
  "tickets",
  "packages",
  "spinItems",
  "tgVerifiedUsers"
];

for (const key of requiredArrays) {
  if (!Array.isArray(data[key])) {
    stop(`${key} array পাওয়া যায়নি।`);
  }
}

if (
  !data.paymentConfig ||
  typeof data.paymentConfig !== "object" ||
  !data.storeConfig ||
  typeof data.storeConfig !== "object"
) {
  stop("paymentConfig অথবা storeConfig সঠিক নয়।");
}

for (const user of data.users) {
  if (
    Object.hasOwn(user, "password") ||
    Object.hasOwn(user, "passwordHash")
  ) {
    stop("Password বা passwordHash পাওয়া গেছে।");
  }
}

const collections = {
  orders: data.orders,
  users: data.users,
  tickets: data.tickets,
  packages: data.packages,
  spinItems: data.spinItems
};

console.log("\n🔍 FIREBASE MIGRATION DRY RUN");
console.log("কোনো Firebase write করা হচ্ছে না।\n");

for (const [name, records] of Object.entries(collections)) {
  console.log(`${name}: ${records.length} records`);
}

console.log("\nOther configuration:");
console.log("paymentConfig: present");
console.log("storeConfig: present");
console.log("spinLimitMode:", data.spinLimitMode);
console.log("pinnedSpinId:", data.pinnedSpinId);
console.log("tgVerifiedUsers:", data.tgVerifiedUsers.length);

console.log("\n⚠️ এটি শুধু পরিকল্পনা দেখাচ্ছে।");
console.log("Firebase-এ কোনো ডেটা লেখা, পরিবর্তন বা মুছে ফেলা হয়নি।");
console.log("বাস্তব Import-এর আগে Firebase Admin SDK, নিরাপদ credentials,");
console.log("document ID mapping এবং existing-data checks যুক্ত করতে হবে।");
