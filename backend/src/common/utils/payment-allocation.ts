/** Divide o valor em parcelas de centavos inteiros; as primeiras recebem o resto. */
export function allocatePaymentCents(totalCents: bigint, months: number) {
  if (!Number.isInteger(months) || months < 1 || months > 600 || totalCents < BigInt(months)) {
    throw new RangeError('Prazo ou valor insuficiente para parcelas mensais.');
  }
  const count = BigInt(months);
  const shortCount = BigInt(Math.min(12, months));
  const base = totalCents / count;
  const remainder = totalCents % count;
  const short = base * shortCount + (remainder < shortCount ? remainder : shortCount);
  return { short, long: totalCents - short };
}
