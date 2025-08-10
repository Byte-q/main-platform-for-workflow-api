/*
  Warnings:

  - The values [MANGER,TENANT] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "public"."Role_new" AS ENUM ('ADMIN', 'MEMBER', 'USER', 'OWNER');
ALTER TABLE "public"."Users" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "public"."Users" ALTER COLUMN "role" TYPE "public"."Role_new" USING ("role"::text::"public"."Role_new");
ALTER TYPE "public"."Role" RENAME TO "Role_old";
ALTER TYPE "public"."Role_new" RENAME TO "Role";
DROP TYPE "public"."Role_old";
ALTER TABLE "public"."Users" ALTER COLUMN "role" SET DEFAULT 'USER';
COMMIT;

-- DropForeignKey
ALTER TABLE "public"."Users" DROP CONSTRAINT "Users_tenantId_fkey";

-- AlterTable
ALTER TABLE "public"."Users" ALTER COLUMN "tenantId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Users" ADD CONSTRAINT "Users_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "public"."Tenants"("id") ON DELETE SET NULL ON UPDATE CASCADE;
