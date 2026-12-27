-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Branch" AS ENUM ('hw', 'gastro', 'clean', 'free');

-- CreateEnum
CREATE TYPE "Trade" AS ENUM ('shk', 'maler', 'tischler', 'gala', 'dach', 'fliesen');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('meister', 'geselle', 'helfer', 'azubi');

-- CreateEnum
CREATE TYPE "OrderStatus" AS ENUM ('draft', 'offer', 'work', 'billed', 'done');

-- CreateEnum
CREATE TYPE "Fuel" AS ENUM ('diesel', 'benzin');

-- CreateEnum
CREATE TYPE "PriceMode" AS ENUM ('markup', 'margin', 'price');

-- CreateEnum
CREATE TYPE "TaxMode" AS ENUM ('regel', 'klein');

-- CreateEnum
CREATE TYPE "PlanId" AS ENUM ('test', 'solo', 'team');

-- CreateEnum
CREATE TYPE "Billing" AS ENUM ('monat', 'jahr');

-- CreateEnum
CREATE TYPE "InvoiceLang" AS ENUM ('de', 'en');

-- CreateEnum
CREATE TYPE "TimeMode" AS ENUM ('h', 'span');

-- CreateEnum
CREATE TYPE "TimeType" AS ENUM ('work', 'travel');

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "email" TEXT,
    "companyId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Company" (
    "id" UUID NOT NULL,
    "owner" TEXT NOT NULL DEFAULT '',
    "name" TEXT NOT NULL DEFAULT '',
    "street" TEXT NOT NULL DEFAULT '',
    "zip" TEXT NOT NULL DEFAULT '',
    "city" TEXT NOT NULL DEFAULT '',
    "phone" TEXT NOT NULL DEFAULT '',
    "email" TEXT NOT NULL DEFAULT '',
    "trade" "Trade",
    "branch" "Branch" NOT NULL DEFAULT 'hw',
    "taxMode" "TaxMode" NOT NULL DEFAULT 'regel',
    "taxNo" TEXT NOT NULL DEFAULT '',
    "vatId" TEXT NOT NULL DEFAULT '',
    "iban" TEXT NOT NULL DEFAULT '',
    "bic" TEXT NOT NULL DEFAULT '',
    "bank" TEXT NOT NULL DEFAULT '',
    "plan" "PlanId" NOT NULL DEFAULT 'test',
    "billing" "Billing" NOT NULL DEFAULT 'monat',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Settings" (
    "companyId" UUID NOT NULL,
    "prodHours" DECIMAL(8,2) NOT NULL DEFAULT 120,
    "risk" DECIMAL(6,2) NOT NULL DEFAULT 5,
    "profit" DECIMAL(6,2) NOT NULL DEFAULT 12,
    "vat" DECIMAL(5,2) NOT NULL DEFAULT 19,
    "due" INTEGER NOT NULL DEFAULT 14,
    "nextInv" INTEGER NOT NULL DEFAULT 1,
    "names" BOOLEAN NOT NULL DEFAULT false,
    "invLang" "InvoiceLang" NOT NULL DEFAULT 'de',
    "fuel" "Fuel" NOT NULL DEFAULT 'diesel',
    "cons" DECIMAL(6,2) NOT NULL DEFAULT 9,
    "diesel" DECIMAL(8,3) NOT NULL DEFAULT 1.65,
    "benzin" DECIMAL(8,3) NOT NULL DEFAULT 1.75,
    "wear" DECIMAL(8,3) NOT NULL DEFAULT 0.25,
    "guides" JSONB NOT NULL DEFAULT '{"on":true,"veh":8,"vehH":6,"waste":15,"mat":60,"cph":75,"margin":10,"food":35}',

    CONSTRAINT "Settings_pkey" PRIMARY KEY ("companyId")
);

-- CreateTable
CREATE TABLE "FixedCost" (
    "id" UUID NOT NULL,
    "companyId" UUID NOT NULL,
    "name" TEXT NOT NULL DEFAULT '',
    "amt" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FixedCost_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Employee" (
    "id" UUID NOT NULL,
    "companyId" UUID NOT NULL,
    "name" TEXT NOT NULL DEFAULT '',
    "role" "Role" NOT NULL,
    "wage" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "lnk" DECIMAL(6,3) NOT NULL DEFAULT 1.8,
    "year" INTEGER NOT NULL DEFAULT 1,
    "verg" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "std" DECIMAL(8,2) NOT NULL DEFAULT 160,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Employee_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Order" (
    "id" UUID NOT NULL,
    "companyId" UUID NOT NULL,
    "title" TEXT NOT NULL DEFAULT '',
    "trade" "Trade",
    "branch" "Branch" NOT NULL,
    "status" "OrderStatus" NOT NULL DEFAULT 'draft',
    "date" DATE NOT NULL,
    "customerName" TEXT NOT NULL DEFAULT '',
    "customerStreet" TEXT NOT NULL DEFAULT '',
    "customerZip" TEXT NOT NULL DEFAULT '',
    "customerCity" TEXT NOT NULL DEFAULT '',
    "customerEmail" TEXT NOT NULL DEFAULT '',
    "customerRef" TEXT NOT NULL DEFAULT '',
    "materials" JSONB NOT NULL DEFAULT '[]',
    "machines" JSONB NOT NULL DEFAULT '[]',
    "items" JSONB NOT NULL DEFAULT '[]',
    "dur" JSONB NOT NULL DEFAULT '{"w":1,"d":5,"h":8}',
    "gx" JSONB NOT NULL DEFAULT '{"guests":0,"perGuest":true,"drink":0,"dm":150}',
    "cx" JSONB NOT NULL DEFAULT '{"area":0,"perf":150,"visits":1,"sw":0,"we":0,"night":0,"sp":0,"flat":0}',
    "km" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "fuel" "Fuel" NOT NULL,
    "cons" DECIMAL(6,2) NOT NULL,
    "fuelPrice" DECIMAL(8,3) NOT NULL,
    "wear" DECIMAL(8,3) NOT NULL,
    "transport" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "risk" DECIMAL(6,2) NOT NULL,
    "profit" DECIMAL(6,2) NOT NULL,
    "margin" DECIMAL(6,2) NOT NULL DEFAULT 20,
    "priceMode" "PriceMode" NOT NULL DEFAULT 'markup',
    "target" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "gut" DECIMAL(12,2) NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TeamMember" (
    "orderId" UUID NOT NULL,
    "employeeId" UUID NOT NULL,
    "position" INTEGER NOT NULL,
    "hw" DECIMAL(8,2) NOT NULL DEFAULT 0,
    "ht" DECIMAL(8,2) NOT NULL DEFAULT 0,
    "calc" JSONB NOT NULL,

    CONSTRAINT "TeamMember_pkey" PRIMARY KEY ("orderId","employeeId")
);

-- CreateTable
CREATE TABLE "TimeEntry" (
    "id" UUID NOT NULL,
    "companyId" UUID NOT NULL,
    "employeeId" UUID NOT NULL,
    "orderId" UUID,
    "date" DATE NOT NULL,
    "mode" "TimeMode" NOT NULL DEFAULT 'h',
    "hours" DECIMAL(5,2) NOT NULL DEFAULT 8,
    "from" TEXT NOT NULL DEFAULT '07:00',
    "to" TEXT NOT NULL DEFAULT '16:00',
    "pause" INTEGER NOT NULL DEFAULT 30,
    "type" "TimeType" NOT NULL DEFAULT 'work',
    "task" TEXT NOT NULL DEFAULT '',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TimeEntry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Invoice" (
    "id" UUID NOT NULL,
    "companyId" UUID NOT NULL,
    "orderId" UUID,
    "number" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "serviceDate" DATE NOT NULL,
    "dueDate" DATE NOT NULL,
    "lang" "InvoiceLang" NOT NULL,
    "title" TEXT NOT NULL,
    "seller" JSONB NOT NULL,
    "customer" JSONB NOT NULL,
    "lines" JSONB NOT NULL,
    "net" DECIMAL(12,2) NOT NULL,
    "vatRate" DECIMAL(5,2) NOT NULL,
    "vat" DECIMAL(12,2) NOT NULL,
    "gross" DECIMAL(12,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Invoice_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "User_companyId_idx" ON "User"("companyId");

-- CreateIndex
CREATE INDEX "FixedCost_companyId_idx" ON "FixedCost"("companyId");

-- CreateIndex
CREATE INDEX "Employee_companyId_idx" ON "Employee"("companyId");

-- CreateIndex
CREATE INDEX "Order_companyId_createdAt_idx" ON "Order"("companyId", "createdAt");

-- CreateIndex
CREATE INDEX "TeamMember_employeeId_idx" ON "TeamMember"("employeeId");

-- CreateIndex
CREATE INDEX "TimeEntry_companyId_date_idx" ON "TimeEntry"("companyId", "date");

-- CreateIndex
CREATE INDEX "TimeEntry_employeeId_idx" ON "TimeEntry"("employeeId");

-- CreateIndex
CREATE INDEX "TimeEntry_orderId_idx" ON "TimeEntry"("orderId");

-- CreateIndex
CREATE UNIQUE INDEX "Invoice_orderId_key" ON "Invoice"("orderId");

-- CreateIndex
CREATE UNIQUE INDEX "Invoice_companyId_number_key" ON "Invoice"("companyId", "number");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Settings" ADD CONSTRAINT "Settings_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FixedCost" ADD CONSTRAINT "FixedCost_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Employee" ADD CONSTRAINT "Employee_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TeamMember" ADD CONSTRAINT "TeamMember_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TeamMember" ADD CONSTRAINT "TeamMember_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TimeEntry" ADD CONSTRAINT "TimeEntry_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TimeEntry" ADD CONSTRAINT "TimeEntry_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TimeEntry" ADD CONSTRAINT "TimeEntry_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Invoice" ADD CONSTRAINT "Invoice_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Invoice" ADD CONSTRAINT "Invoice_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE SET NULL ON UPDATE CASCADE;

