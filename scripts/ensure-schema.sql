CREATE TABLE IF NOT EXISTS "ShidbarAccount" (
  "id" TEXT NOT NULL,
  "username" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "role" TEXT NOT NULL,
  "displayName" TEXT NOT NULL,
  "companyName" TEXT NOT NULL DEFAULT '',
  "phone" TEXT NOT NULL DEFAULT '',
  "email" TEXT NOT NULL DEFAULT '',
  "address" TEXT NOT NULL DEFAULT '',
  "contractType" TEXT NOT NULL DEFAULT 'پخش مویرگی',
  "status" TEXT NOT NULL DEFAULT 'ACTIVE',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ShidbarAccount_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "ShidbarAccount_username_key" ON "ShidbarAccount"("username");

CREATE TABLE IF NOT EXISTS "ShidbarSession" (
  "id" TEXT NOT NULL,
  "token" TEXT NOT NULL,
  "accountId" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ShidbarSession_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "ShidbarSession_token_key" ON "ShidbarSession"("token");
DO $$ BEGIN
  ALTER TABLE "ShidbarSession" ADD CONSTRAINT "ShidbarSession_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "ShidbarAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "ShidbarLoad" (
  "id" TEXT NOT NULL,
  "number" TEXT NOT NULL,
  "bijakNumber" TEXT NOT NULL,
  "supplierId" TEXT NOT NULL,
  "invoiceNumber" TEXT NOT NULL,
  "brandName" TEXT NOT NULL,
  "storeName" TEXT NOT NULL,
  "cargoType" TEXT NOT NULL,
  "cartonCount" INTEGER NOT NULL,
  "cargoAmount" DECIMAL(18,4) NOT NULL,
  "province" TEXT NOT NULL,
  "county" TEXT,
  "city" TEXT NOT NULL,
  "warehouseName" TEXT NOT NULL DEFAULT 'شورآباد',
  "receivedAt" TIMESTAMP(3),
  "promisedDeliveryAt" TIMESTAMP(3),
  "shipAt" TIMESTAMP(3) NOT NULL,
  "notes" TEXT,
  "status" TEXT NOT NULL DEFAULT 'REGISTERED',
  "driverName" TEXT,
  "driverPhone" TEXT,
  "vehiclePlate" TEXT,
  "vehicleType" TEXT,
  "assignmentNumber" TEXT,
  "exitReceiptNumber" TEXT,
  "contractType" TEXT,
  "invoiceIssuedNumber" TEXT,
  "invoiceIssuedAmount" DECIMAL(18,4),
  "invoiceIssuedAt" TIMESTAMP(3),
  "deliveryReceiptName" TEXT,
  "deliveryReceiptPath" TEXT,
  "warehouseReceivedAt" TIMESTAMP(3),
  "departedAt" TIMESTAMP(3),
  "arrivedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ShidbarLoad_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "ShidbarLoad_number_key" ON "ShidbarLoad"("number");
CREATE UNIQUE INDEX IF NOT EXISTS "ShidbarLoad_bijakNumber_key" ON "ShidbarLoad"("bijakNumber");
CREATE INDEX IF NOT EXISTS "ShidbarLoad_supplierId_status_idx" ON "ShidbarLoad"("supplierId", "status");
CREATE INDEX IF NOT EXISTS "ShidbarLoad_status_idx" ON "ShidbarLoad"("status");
DO $$ BEGIN
  ALTER TABLE "ShidbarLoad" ADD CONSTRAINT "ShidbarLoad_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "ShidbarAccount"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "receiverName" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "receiverPhone" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "address" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "deliveryTime" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "shippingCost" DECIMAL(18,4) NOT NULL DEFAULT 0;
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "dispatch" JSONB;
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "statementId" TEXT;
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "bayName" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "branchName" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "distributorName" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "bijakFileName" TEXT;
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "bijakFilePath" TEXT;
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "costTitle" TEXT NOT NULL DEFAULT '';
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "costAmount" DECIMAL(18,4) NOT NULL DEFAULT 0;
ALTER TABLE "ShidbarLoad" ADD COLUMN IF NOT EXISTS "costNote" TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS "ShidbarDepot" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "kind" TEXT NOT NULL,
  "parentId" TEXT,
  "city" TEXT NOT NULL DEFAULT '',
  "address" TEXT NOT NULL DEFAULT '',
  "phone" TEXT NOT NULL DEFAULT '',
  "status" TEXT NOT NULL DEFAULT 'ACTIVE',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ShidbarDepot_pkey" PRIMARY KEY ("id")
);
CREATE INDEX IF NOT EXISTS "ShidbarDepot_parentId_idx" ON "ShidbarDepot"("parentId");
CREATE INDEX IF NOT EXISTS "ShidbarDepot_kind_status_idx" ON "ShidbarDepot"("kind", "status");
DO $$ BEGIN
  ALTER TABLE "ShidbarDepot" ADD CONSTRAINT "ShidbarDepot_parentId_fkey" FOREIGN KEY ("parentId") REFERENCES "ShidbarDepot"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "ShidbarInquiry" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "email" TEXT NOT NULL DEFAULT '',
  "company" TEXT NOT NULL DEFAULT '',
  "message" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ShidbarInquiry_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "ShidbarStatement" (
  "id" TEXT NOT NULL,
  "number" TEXT NOT NULL,
  "supplierId" TEXT NOT NULL,
  "periodLabel" TEXT NOT NULL,
  "year" INTEGER NOT NULL,
  "month" INTEGER NOT NULL,
  "half" INTEGER NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'ISSUED',
  "shippingTotal" DECIMAL(18,4) NOT NULL,
  "paidAmount" DECIMAL(18,4) NOT NULL DEFAULT 0,
  "note" TEXT NOT NULL DEFAULT '',
  "issuedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ShidbarStatement_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "ShidbarStatement_number_key" ON "ShidbarStatement"("number");
CREATE INDEX IF NOT EXISTS "ShidbarStatement_supplierId_year_month_half_idx" ON "ShidbarStatement"("supplierId", "year", "month", "half");
DO $$ BEGIN
  ALTER TABLE "ShidbarStatement" ADD CONSTRAINT "ShidbarStatement_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "ShidbarAccount"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$ BEGIN
  ALTER TABLE "ShidbarLoad" ADD CONSTRAINT "ShidbarLoad_statementId_fkey" FOREIGN KEY ("statementId") REFERENCES "ShidbarStatement"("id") ON DELETE SET NULL ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "ShidbarSaving" (
  "id" TEXT NOT NULL,
  "number" TEXT NOT NULL,
  "supplierId" TEXT NOT NULL,
  "periodLabel" TEXT NOT NULL,
  "amount" DECIMAL(18,4) NOT NULL,
  "paidAmount" DECIMAL(18,4) NOT NULL DEFAULT 0,
  "note" TEXT NOT NULL DEFAULT '',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ShidbarSaving_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "ShidbarSaving_number_key" ON "ShidbarSaving"("number");
CREATE INDEX IF NOT EXISTS "ShidbarSaving_supplierId_idx" ON "ShidbarSaving"("supplierId");
DO $$ BEGIN
  ALTER TABLE "ShidbarSaving" ADD CONSTRAINT "ShidbarSaving_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "ShidbarAccount"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
