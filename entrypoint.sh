#!/bin/bash
set -e

# Use environment variables or defaults
DB_HOST="${SQL_HOST:-db}"
DB_PORT="${SQL_PORT:-5432}"

echo "=========================================================="
echo " LSP SV IPB - Docker Startup Initiated"
echo "=========================================================="
echo "Menunggu database PostgreSQL di ${DB_HOST}:${DB_PORT}..."

# Wait for PostgreSQL to be ready
until nc -z -v -w30 "$DB_HOST" "$DB_PORT"; do
  echo "Database belum siap, mencoba lagi dalam 2 detik..."
  sleep 2
done

echo "Database siap! Menjalankan migrasi skema..."

# Run drizzle push to sync schema with postgresql database
npx drizzle-kit push

echo "Skema database berhasil disinkronkan!"
echo "Memulai server Node.js dalam mode produksi..."
echo "=========================================================="

# Start the production application
npm run start
