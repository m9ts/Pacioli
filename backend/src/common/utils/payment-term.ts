import { BadRequestException } from '@nestjs/common';
import { Account, Prisma } from '@prisma/client';
import { DEFAULT_CHART } from '../../accounts/default-chart';
import type { PostingLine } from '../../journal/journal.service';
import { money, dec } from './decimal';
import { allocatePaymentCents } from './payment-allocation';

export function validatePaymentTerm(isDeferred: boolean, months?: number): number | undefined {
  if (!isDeferred) {
    if (months != null) throw new BadRequestException('Informe prazo somente para operações a prazo.');
    return undefined;
  }
  if (months == null || !Number.isInteger(months) || months < 1 || months > 600) {
    throw new BadRequestException('Informe o prazo de pagamento em meses inteiros (1 a 600).');
  }
  return months;
}

/** Parcelas mensais, sem juros: distribui centavos excedentes nas primeiras parcelas. */
export function splitPaymentTerm(total: Prisma.Decimal, months: number) {
  try {
    const { short, long } = allocatePaymentCents(BigInt(money(total).times(100).toFixed(0)), months);
    return { short: dec(short.toString()).div(100), long: dec(long.toString()).div(100) };
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    throw new BadRequestException('O prazo deve ser válido e o valor total deve permitir parcelas de pelo menos R$ 0,01.');
  }
}

/** Empresas antigas não têm as novas contas. Cria somente as ausentes, sem alterar contas existentes. */
async function ensureLongTermAccount(tx: Prisma.TransactionClient, companyId: string, ref: string) {
  const definition = DEFAULT_CHART.find((item) => item.referenceCode === ref);
  if (!definition) throw new BadRequestException('Conta de longo prazo não configurada.');
  async function ensure(code: string): Promise<Account> {
    const item = DEFAULT_CHART.find((entry) => entry.code === code)!;
    const existing = await tx.account.findFirst({ where: { companyId, ...(item.referenceCode ? { referenceCode: item.referenceCode } : { code }) } });
    if (existing) {
      if (existing.type !== item.type || existing.classification !== item.classification ||
          existing.nature !== item.nature || existing.statementGroup !== item.statementGroup || !existing.active) {
        throw new BadRequestException(`Conta ${existing.code} incompatível com a classificação de longo prazo.`);
      }
      return existing;
    }
    const conflict = await tx.account.findFirst({ where: { companyId, code } });
    if (conflict) throw new BadRequestException(`Código ${code} já utilizado. Revise o plano de contas.`);
    const parent = item.parentCode ? await ensure(item.parentCode) : undefined;
    return tx.account.create({ data: { companyId, code, name: item.name, classification: item.classification,
      nature: item.nature, type: item.type, statementGroup: item.statementGroup, referenceCode: item.referenceCode,
      isSystem: Boolean(item.referenceCode), parentId: parent?.id } });
  }
  return ensure(definition.code);
}

export async function paymentTermLines(
  tx: Prisma.TransactionClient, companyId: string, total: Prisma.Decimal, months: number,
  shortRef: string, longRef: string, side: 'debit' | 'credit', description: string,
): Promise<PostingLine[]> {
  const { short, long } = splitPaymentTerm(total, months);
  const lines: PostingLine[] = [];
  if (short.greaterThan(0)) lines.push({ accountRef: shortRef, [side]: short, description: `${description} — curto prazo` });
  if (long.greaterThan(0)) {
    const account = await ensureLongTermAccount(tx, companyId, longRef);
    lines.push({ accountId: account.id, [side]: long, description: `${description} — longo prazo` });
  }
  return lines;
}
