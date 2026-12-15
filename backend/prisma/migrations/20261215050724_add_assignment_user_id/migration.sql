-- AlterTable
ALTER TABLE "Assignment" ADD COLUMN "userId" TEXT;

-- CreateIndex
CREATE INDEX "Assignment_userId_idx" ON "Assignment"("userId");
