import postgres from "postgres";

const projectRef = "aogbfpfxoqyummgyxgwn";
console.log(`\n=== Supabase Migration: Add Block Column ===`);
console.log(`Targeting Project: ${projectRef}\n`);

// Prompt user for their database password
const password = prompt("Enter your Supabase database password: ");

if (!password) {
  console.error("Error: Database password is required.");
  process.exit(1);
}

// Direct connection string
const connectionString = `postgresql://postgres:${encodeURIComponent(password)}@db.${projectRef}.supabase.co:5432/postgres?sslmode=require`;

const sqlQuery = `
-- Add optional block column to holding_cards
ALTER TABLE public.holding_cards
ADD COLUMN IF NOT EXISTS block TEXT;
`;

console.log("Connecting to Supabase Database...");
const sql = postgres(connectionString);

try {
  await sql.unsafe(sqlQuery);
  console.log("\n✅ Success! Added 'block' column to holding_cards table.");
} catch (err) {
  console.error("\n❌ Error applying migration:", err.message);
} finally {
  await sql.end();
}
