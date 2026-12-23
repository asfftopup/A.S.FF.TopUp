
import fs from "node:fs";

const filePath = process.argv[2] || "./migration.json";

function fail(message) {
  console.error(`❌ VALIDATION FAILED: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(filePath)) {
  fail(`Migration JSON পাওয়া যায়নি: ${filePath}`);
}

let data;

try {
  data = JSON.parse(fs.readFileSync(filePath, "utf8"));
} catch (error) {
  fail(`JSON পড়তে সমস্যা: ${error.message}`);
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
    fail(`${key} অবশ্যই একটি array হতে হবে।`);
  }
}

const requiredObjects = ["paymentConfig", "storeConfig"];

for (const key of requiredObjects) {
  if (
    !data[key] ||
    typeof data[key] !== "object" ||
    Array.isArray(data[key])
  ) {
    fail(`${key} অবশ্যই একটি object হতে হবে।`);
  }
}

if (typeof data.spinLimitMode !== "string") {
  fail("spinLimitMode পাওয়া যায়নি বা ভুল।");
}

if (typeof data.pinnedSpinId !== "string") {
  fail("pinnedSpinId পাওয়া যায়নি বা ভুল।");
}

// Password data must never be migrated.
for (const user of data.users) {
  if (
    Object.hasOwn(user, "password") ||
    Object.hasOwn(user, "passwordHash")
  ) {
    fail("User data-তে password/passwordHash পাওয়া গেছে।");
  }
}

// Historical duplicate transaction IDs are allowed.
// They must be reported, not deleted.
const transactionCounts = new Map();

for (const order of data.orders) {
  if (!order || typeof order !== "object") {
    fail("Orders-এর মধ্যে ভুল record পাওয়া গেছে।");
  }

  if (!order.id) {
    fail("একটি order-এর ID নেই।");
  }

  if (order.trxId) {
    transactionCounts.set(
      order.trxId,
      (transactionCounts.get(order.trxId) || 0) + 1
    );
  }
}

const duplicateTransactions = [...transactionCounts]
  .filter(([, count]) => count > 1)
  .map(([trxId, count]) => ({ trxId, count }));

console.log("\n✅ JSON structure validation passed.");
console.log("📦 Orders:", data.orders.length);
console.log("👤 Users:", data.users.length);
console.log("🎫 Tickets:", data.tickets.length);
console.log("🛍️ Packages:", data.packages.length);
console.log("🎡 Spin items:", data.spinItems.length);
console.log("📨 Telegram verified users:", data.tgVerifiedUsers.length);

if (duplicateTransactions.length) {
  console.warn("\n⚠️ Historical duplicate transaction IDs:");
  console.table(duplicateTransactions);
  console.warn("এগুলো ইচ্ছাকৃতভাবে মুছে ফেলা হয়নি।");
}

console.log("\n🔒 এটি শুধু পরীক্ষা করেছে। Firebase-এ কোনো ডেটা লেখা হয়নি।");
