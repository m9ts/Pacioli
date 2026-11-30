-- Confirmação de e-mail e recuperação de senha
ALTER TABLE "User" ADD COLUMN "emailVerifiedAt" TIMESTAMP(3);
