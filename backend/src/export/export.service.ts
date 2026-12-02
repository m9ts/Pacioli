import { Injectable } from '@nestjs/common';
import ExcelJS from 'exceljs';
import PdfPrinterDefault from 'pdfmake';
import { BadRequestException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { ReportsService } from '../reports/reports.service';
import { JournalService } from '../journal/journal.service';
import { AssetsService } from '../assets/assets.service';
import { ProductsService } from '../stock/products.service';
import { brl, formatDateTimeBR, formatIsoDateBR } from './format';

const PdfPrinter: any = (PdfPrinterDefault as any).default ?? PdfPrinterDefault;

const SOURCE_LABELS: Record<string, string> = {
  MANUAL: 'Manual',
  ABERTURA: 'Abertura',
  SALDO_INICIAL: 'Saldos iniciais',
  COMPRA: 'Compra',
  VENDA: 'Venda',
  AJUSTE_ESTOQUE: 'Ajuste de estoque',
  DEVOLUCAO: 'Devolução',
  AQUISICAO_ATIVO: 'Aquisição de ativo',
  BAIXA_ATIVO: 'Baixa de ativo',
  DEPRECIACAO: 'Depreciação',
  ENCERRAMENTO: 'Encerramento',
  ESTORNO: 'Estorno',
};

export interface ExportFilters {
  from?: string;
  to?: string;
  date?: string;
  periodId?: string;
  accountId?: string;
  compare?: boolean;
}

interface Table {
  title?: string;
  columns: { header: string; width?: number | string; align?: 'left' | 'right' | 'center' }[];
  rows: (string | number | null)[][];
  footer?: (string | number | null)[] | null;
}

const NAVY = '12304F';
const LIGHT = 'EEF2F7';

// Paleta "papel e café" usada na interface do Pacioli.
const BROWN = '#452F1F';
const GOLD = '#C98F3D';
const CREAM = '#F4ECDF';
const PAPER = '#FAF7F2';
const INK = '#332318';
const MUTED = '#7A6A58';
const LINE = '#D6BD9C';

const REPORT_FILE_LABELS: Record<string, string> = {
  journal: 'Livro Diário',
  'trial-balance': 'Balancete de Verificação',
  'balance-sheet': 'Balanço Patrimonial',
  dre: 'DRE',
  ledger: 'Livro Razão',
  stock: 'Relatório de Estoque',
  assets: 'Relatório de Ativos',
  accounts: 'Plano de Contas',
};

/** Remove caracteres inválidos em nomes de arquivo e limita o tamanho. */
function safeFilePart(value: string): string {
  return value
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

@Injectable()
export class ExportService {
  private printer: any;

  constructor(
    private readonly prisma: PrismaService,
    private readonly reports: ReportsService,
    private readonly journal: JournalService,
    private readonly assets: AssetsService,
    private readonly products: ProductsService,
  ) {
    this.printer = new (PdfPrinter as any)({
      Roboto: {
        normal: 'Helvetica',
        bold: 'Helvetica-Bold',
        italics: 'Helvetica-Oblique',
        bolditalics: 'Helvetica-BoldOblique',
      },
    });
  }

  private async company(companyId: string) {
    const company = await this.prisma.company.findUnique({
      where: { id: companyId },
      select: {
        legalName: true,
        tradeName: true,
        cnpj: true,
        city: true,
        state: true,
      },
    });
    if (!company) throw new BadRequestException('Empresa não encontrada.');
    return company;
  }

  private titleLine(company: any, title: string, subtitle?: string) {
    return [`${company.legalName} — ${company.tradeName}`, title, subtitle].filter(Boolean) as string[];
  }

  // ──────────────────────────────────────────────
  // Excel
  // ──────────────────────────────────────────────
  private async buildWorkbook(
    company: any,
    title: string,
    subtitle: string,
    tables: Table[],
  ): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'Pacioli — Simulador Educacional de Contabilidade';
    workbook.created = new Date();

    for (const table of tables) {
      const sheet = workbook.addWorksheet(table.title?.slice(0, 30) ?? title.slice(0, 30));
      let rowIndex = 1;

      sheet.mergeCells(1, 1, 1, Math.max(2, table.columns.length));
      const companyCell = sheet.getCell(1, 1);
      companyCell.value = `${company.legalName} — ${company.tradeName}`;
      companyCell.font = { bold: true, size: 12, color: { argb: NAVY } };
      rowIndex++;

      sheet.mergeCells(rowIndex, 1, rowIndex, Math.max(2, table.columns.length));
      const titleCell = sheet.getCell(rowIndex, 1);
      titleCell.value = title;
      titleCell.font = { bold: true, size: 14 };
      rowIndex++;

      if (subtitle) {
        sheet.mergeCells(rowIndex, 1, rowIndex, Math.max(2, table.columns.length));
        const subtitleCell = sheet.getCell(rowIndex, 1);
        subtitleCell.value = subtitle;
        subtitleCell.font = { italic: true, size: 10, color: { argb: '555555' } };
        rowIndex++;
      }

      const generated = sheet.getCell(rowIndex, 1);
      generated.value = `Gerado em ${formatDateTimeBR(new Date())} pelo sistema Pacioli`;
      generated.font = { italic: true, size: 9, color: { argb: '777777' } };
      rowIndex += 2;

      const headerRow = sheet.getRow(rowIndex);
      table.columns.forEach((column, index) => {
        const cell = headerRow.getCell(index + 1);
        cell.value = column.header;
        cell.font = { bold: true, color: { argb: 'FFFFFF' } };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: NAVY } };
        cell.alignment = { horizontal: column.align === 'right' ? 'right' : 'left' };
        sheet.getColumn(index + 1).width =
          typeof column.width === 'number' ? column.width : Math.max(12, column.header.length + 4);
      });
      headerRow.commit();
      rowIndex++;

      for (const row of table.rows) {
        const excelRow = sheet.getRow(rowIndex);
        row.forEach((value, index) => {
          const cell = excelRow.getCell(index + 1);
          if (typeof value === 'number') {
            cell.value = value;
            cell.numFmt = '#,##0.00';
            cell.alignment = { horizontal: 'right' };
          } else {
            cell.value = value ?? '';
          }
        });
        excelRow.commit();
        rowIndex++;
      }

      if (table.footer) {
        const footerRow = sheet.getRow(rowIndex);
        table.footer.forEach((value, index) => {
          const cell = footerRow.getCell(index + 1);
          if (typeof value === 'number') {
            cell.value = value;
            cell.numFmt = '#,##0.00';
            cell.alignment = { horizontal: 'right' };
          } else {
            cell.value = value ?? '';
          }
          cell.font = { bold: true };
          cell.border = { top: { style: 'thin' } };
          cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LIGHT } };
        });
        footerRow.commit();
      }
    }

    const buffer = await workbook.xlsx.writeBuffer();
    return Buffer.from(buffer as ArrayBuffer);
  }

  // ──────────────────────────────────────────────
  // PDF
  // ──────────────────────────────────────────────
  // pdfmake 0.2 keeps non-numeric string widths as strings in column math
  // (producing NaN and crashing pdfkit), so every width is normalized here.
  // Integer values >= 10 are treated as absolute points ('36' → 36pt);
  // fractional values < 10 were authored as relative weights (e.g. '3.2',
  // '1.1') and are converted to '%' of the width left after absolute columns.
  private resolvePdfWidths(columns: Table['columns']): (number | string)[] {
    // A4 (pdfmake default page) with default 40pt margins on each side.
    const CONTENT_WIDTH = 595.28 - 80;

    const parsed = columns.map((column) => {
      const width = column.width as number | string | null | undefined;
      if (width == null || width === '*' || width === 'star' || width === 'auto') return width as string;
      if (typeof width === 'string' && width.endsWith('%')) return width;
      const numeric = typeof width === 'number' ? width : parseFloat(width);
      return Number.isFinite(numeric) ? numeric : '*';
    });

    const absoluteSum = parsed.reduce<number>(
      (sum, width) => sum + (typeof width === 'number' && width >= 10 ? width : 0),
      0,
    );
    const weightSum = parsed.reduce<number>(
      (sum, width) => sum + (typeof width === 'number' && width < 10 ? width : 0),
      0,
    );

    if (weightSum > 0 && absoluteSum < CONTENT_WIDTH) {
      const budgetPct = ((CONTENT_WIDTH - absoluteSum) / CONTENT_WIDTH) * 100;
      return parsed.map((width) => {
        if (typeof width !== 'number') return width;
        if (width < 10) return `${((width / weightSum) * budgetPct).toFixed(4)}%`;
        return width;
      });
    }

    // Weights can't be honored (or there are none) — fall back to star for
    // small values so the table still fits the page.
    return parsed.map((width) => (typeof width === 'number' && width < 10 ? '*' : width));
  }

  private async buildPdf(
    company: any,
    title: string,
    subtitle: string,
    tables: Table[],
  ): Promise<Buffer> {
    const details = [
      company.tradeName && company.tradeName !== company.legalName ? company.tradeName : null,
      company.cnpj ? `CNPJ ${company.cnpj}` : null,
      company.city ? `${company.city}${company.state ? `/${company.state}` : ''}` : null,
    ]
      .filter(Boolean)
      .join('  ·  ');

    const content: any[] = [
      {
        columns: [
          {
            width: 30,
            table: {
              widths: [26],
              heights: [26],
              body: [[{ text: 'P', style: 'badge', fillColor: GOLD }]],
            },
            layout: {
              hLineWidth: () => 0,
              vLineWidth: () => 0,
              paddingLeft: () => 0,
              paddingRight: () => 0,
              paddingTop: () => 0,
              paddingBottom: () => 0,
            },
          },
          {
            width: '*',
            margin: [10, 0, 0, 0],
            stack: [
              { text: 'PACIOLI', style: 'brand' },
              { text: 'SIMULADOR CONTÁBIL EDUCACIONAL', style: 'brandTag' },
            ],
          },
        ],
      },
      {
        canvas: [
          { type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1.2, lineColor: GOLD },
        ],
        margin: [0, 10, 0, 0],
      },
      { text: title, style: 'title' },
      { text: company.legalName, style: 'company' },
    ];
    if (details) content.push({ text: details, style: 'companySmall' });
    if (subtitle) content.push({ text: subtitle, style: 'subtitle' });
    content.push({
      text: `Documento gerado em ${formatDateTimeBR(new Date())}`,
      style: 'meta',
    });

    for (const table of tables) {
      if (table.title && table.title !== title && !title.includes(table.title)) {
        content.push({ text: table.title, style: 'section', margin: [0, 14, 0, 5] });
      }

      const widths = this.resolvePdfWidths(table.columns);

      content.push({
        table: {
          headerRows: 1,
          widths,
          body: [
            table.columns.map((column) => ({
              text: column.header,
              style: 'th',
              alignment: column.align ?? 'left',
              fillColor: BROWN,
            })),
            ...table.rows.map((row) =>
              row.map((value, index) => ({
                text: typeof value === 'number' ? brl(value) : value ?? '',
                alignment: table.columns[index].align ?? 'left',
                style: 'td',
              })),
            ),
          ],
        },
        layout: {
          hLineWidth: (rowIndex: number, node: any) =>
            rowIndex === 0 ? 0.9 : rowIndex === node.table.body.length ? 0.6 : 0.35,
          vLineWidth: () => 0,
          hLineColor: (rowIndex: number) => (rowIndex === 0 ? BROWN : LINE),
          paddingLeft: () => 5,
          paddingRight: () => 5,
          paddingTop: () => 4,
          paddingBottom: () => 4,
          fillColor: (rowIndex: number) =>
            rowIndex === 0 ? BROWN : rowIndex % 2 === 0 ? '#FBF7F0' : null,
        },
      });

      if (table.footer) {
        content.push({
          table: {
            widths,
            body: [
              table.footer.map((value, index) => ({
                text: typeof value === 'number' ? brl(value) : value ?? '',
                alignment: table.columns[index].align ?? 'left',
                style: 'tfooter',
                fillColor: CREAM,
              })),
            ],
          },
          layout: {
            hLineWidth: (rowIndex: number) => (rowIndex === 0 ? 0.9 : 0),
            vLineWidth: () => 0,
            hLineColor: () => GOLD,
            fillColor: () => CREAM,
            paddingLeft: () => 5,
            paddingRight: () => 5,
            paddingTop: () => 4,
            paddingBottom: () => 4,
          },
          margin: [0, 0, 0, 14],
        });
      }
    }

    const document = this.printer.createPdfKitDocument(
      {
        content,
        pageMargins: [40, 42, 40, 52],
        defaultStyle: { font: 'Roboto', fontSize: 9, color: INK },
        info: {
          title: `${title} — ${company.legalName}`,
          author: 'Pacioli',
          subject: subtitle || title,
          creator: 'Pacioli — Simulador contábil educacional',
          producer: 'Pacioli',
        },
        styles: {
          badge: {
            fontSize: 17,
            bold: true,
            color: PAPER,
            alignment: 'center',
            margin: [0, 3, 0, 0],
          },
          brand: { fontSize: 13, bold: true, color: BROWN, characterSpacing: 1.4 },
          brandTag: {
            fontSize: 6.8,
            color: GOLD,
            characterSpacing: 0.9,
            margin: [0, 1, 0, 0],
          },
          title: { fontSize: 17, bold: true, color: BROWN, margin: [0, 16, 0, 2] },
          company: { fontSize: 10, bold: true, color: BROWN },
          companySmall: { fontSize: 8.5, color: MUTED, margin: [0, 1, 0, 0] },
          subtitle: { fontSize: 9, color: INK, margin: [0, 6, 0, 0] },
          meta: { fontSize: 7.5, color: MUTED, margin: [0, 3, 0, 6] },
          section: { fontSize: 10, bold: true, color: BROWN, characterSpacing: 0.6 },
          th: { bold: true, color: PAPER, fontSize: 8 },
          td: { fontSize: 8.5, color: INK },
          tfooter: { bold: true, color: BROWN, fontSize: 8.5 },
          brandSmall: { fontSize: 8, bold: true, color: GOLD, characterSpacing: 1.2 },
          headerRight: { fontSize: 8, color: MUTED },
        },
        header: (currentPage: number) =>
          currentPage === 1
            ? { text: '' }
            : {
                margin: [40, 20, 40, 0],
                columns: [
                  { text: 'PACIOLI', style: 'brandSmall' },
                  { text: title, alignment: 'right', style: 'headerRight' },
                ],
              },
        footer: (currentPage: number, pageCount: number) => ({
          margin: [40, 6, 40, 0],
          stack: [
            {
              canvas: [
                { type: 'line', x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 0.5, lineColor: LINE },
              ],
            },
            {
              margin: [0, 5, 0, 0],
              columns: [
                { text: 'Pacioli · Simulador contábil educacional', fontSize: 7.5, color: MUTED },
                {
                  text: `Página ${currentPage} de ${pageCount}`,
                  alignment: 'right',
                  fontSize: 7.5,
                  color: MUTED,
                },
              ],
            },
          ],
        }),
      },
      {} as any,
    );

    return new Promise<Buffer>((resolve, reject) => {
      const chunks: Buffer[] = [];
      document.on('data', (chunk: Buffer) => chunks.push(chunk));
      document.on('end', () => resolve(Buffer.concat(chunks)));
      document.on('error', reject);
      document.end();
    });
  }

  private periodLabel(filters: ExportFilters): string {
    if (filters.from || filters.to) {
      const from = filters.from ? formatIsoDateBR(filters.from) : 'início';
      const to = filters.to ? formatIsoDateBR(filters.to) : 'hoje';
      return `Período: ${from} a ${to}`;
    }
    if (filters.date) return `Data-base: ${formatIsoDateBR(filters.date)}`;
    if (filters.periodId) return 'Período contábil selecionado';
    return 'Exercício corrente';
  }

  // ──────────────────────────────────────────────
  // Conteúdos por relatório
  // ──────────────────────────────────────────────
  private async journalTables(companyId: string, filters: ExportFilters): Promise<Table[]> {
    // A listagem da tela vem do lançamento mais recente para o mais antigo.
    // No PDF/Excel o Diário sai em ordem crescente de número, então buscamos
    // todas as páginas e invertemos o resultado.
    type JournalItem = Awaited<ReturnType<JournalService['list']>>['items'][number];
    const items: JournalItem[] = [];
    let page = 1;
    let totalPages = 1;
    let sumDebit = 0;
    let sumCredit = 0;
    do {
      const data = await this.journal.list(companyId, {
        from: filters.from,
        to: filters.to,
        accountId: filters.accountId,
        page,
        pageSize: 200,
      } as any);
      items.push(...data.items);
      totalPages = data.totalPages;
      sumDebit = data.sumDebit;
      sumCredit = data.sumCredit;
      page += 1;
    } while (page <= totalPages);

    const rows: (string | number | null)[][] = [];
    for (const entry of [...items].reverse()) {
      for (const line of entry.lines) {
        rows.push([
          String(entry.number),
          formatIsoDateBR(entry.date.toISOString()),
          entry.history,
          `${line.account.code} — ${line.account.name}`,
          line.debit ? Number(line.debit) : null,
          line.credit ? Number(line.credit) : null,
          SOURCE_LABELS[entry.source] ?? entry.source,
        ]);
      }
    }

    return [
      {
        title: 'Livro Diário',
        columns: [
          { header: 'Nº', width: '36', align: 'center' },
          { header: 'Data', width: '56' },
          { header: 'Histórico', width: '110' },
          { header: 'Conta', width: '105' },
          { header: 'Débito', width: '46', align: 'right' },
          { header: 'Crédito', width: '46', align: 'right' },
          { header: 'Origem', width: '46' },
        ],
        rows,
        footer: ['TOTAL', null, null, null, sumDebit, sumCredit, null],
      },
    ];
  }

  private async trialBalanceTables(companyId: string, filters: ExportFilters): Promise<Table[]> {
    const report = await this.reports.trialBalance(companyId, filters as any);
    return [
      {
        title: 'Balancete de Verificação',
        columns: [
          { header: 'Código', width: '46' },
          { header: 'Conta', width: '107' },
          { header: 'Saldo ant. D', width: '47', align: 'right' },
          { header: 'Saldo ant. C', width: '47', align: 'right' },
          { header: 'Mov. D', width: '47', align: 'right' },
          { header: 'Mov. C', width: '47', align: 'right' },
          { header: 'Saldo fin. D', width: '47', align: 'right' },
          { header: 'Saldo fin. C', width: '47', align: 'right' },
        ],
        rows: report.rows.map((row) => [
          row.code,
          row.name,
          row.openingDebit,
          row.openingCredit,
          row.movementDebit,
          row.movementCredit,
          row.closingDebit,
          row.closingCredit,
        ]),
        footer: [
          'TOTAIS',
          null,
          report.totals.openingDebit,
          report.totals.openingCredit,
          report.totals.movementDebit,
          report.totals.movementCredit,
          report.totals.closingDebit,
          report.totals.closingCredit,
        ],
      },
      {
        title: 'Verificação',
        columns: [
          { header: 'Indicador', width: '3' },
          { header: 'Valor', width: '1', align: 'right' },
        ],
        rows: [
          ['Débitos e créditos iguais?', report.balanced ? 'SIM' : 'NÃO'],
          ['Divergência (débitos − créditos)', report.difference],
          ['Contas movimentadas', report.movedAccounts],
          ['Contas listadas', report.accountCount],
        ],
      },
    ];
  }

  private async balanceSheetTables(companyId: string, filters: ExportFilters): Promise<Table[]> {
    const report = await this.reports.balanceSheet(companyId, { date: filters.date });
    const rows: (string | number | null)[][] = [];
    const push = (label: string, data: { code: string; name: string; amount: number }[]) => {
      if (data.length > 0) rows.push([label, null]);
      for (const row of data) {
        rows.push([`   ${row.code} — ${row.name}`, row.amount]);
      }
    };
    push('ATIVO CIRCULANTE', report.ativo.circulante.rows);
    rows.push(['Total do Ativo Circulante', report.ativo.circulante.total]);
    push('ATIVO NÃO CIRCULANTE', report.ativo.naoCirculante.rows);
    rows.push(['Total do Ativo Não Circulante', report.ativo.naoCirculante.total]);
    rows.push(['TOTAL DO ATIVO', report.ativo.total]);
    push('PASSIVO CIRCULANTE', report.passivo.circulante.rows);
    rows.push(['Total do Passivo Circulante', report.passivo.circulante.total]);
    push('PASSIVO NÃO CIRCULANTE', report.passivo.naoCirculante.rows);
    rows.push(['Total do Passivo Não Circulante', report.passivo.naoCirculante.total]);
    rows.push(['TOTAL DO PASSIVO', report.passivo.total]);
    push('PATRIMÔNIO LÍQUIDO', report.patrimonioLiquido.rows);
    rows.push(['Resultado do Exercício', report.patrimonioLiquido.resultadoExercicio]);
    rows.push(['TOTAL DO PATRIMÔNIO LÍQUIDO', report.patrimonioLiquido.total]);
    rows.push(['TOTAL DO PASSIVO + PL', report.totalPassivoPl]);
    rows.push([`Balanço ${report.balanced ? 'EQUILIBRADO' : 'DESEQUILIBRADO'} (dif. ${brl(report.difference)})`, null]);

    return [
      {
        title: 'Balanço Patrimonial',
        columns: [
          { header: 'Conta', width: '4' },
          { header: 'Valor', width: '1', align: 'right' },
        ],
        rows,
      },
    ];
  }

  private async dreTables(companyId: string, filters: ExportFilters): Promise<Table[]> {
    const report = await this.reports.dre(companyId, {
      from: filters.from,
      to: filters.to,
      periodId: filters.periodId,
      compare: filters.compare,
    } as any);

    const rows: (string | number | null)[][] = [];
    const order = [
      'Receita Bruta',
      '(-) Deduções da Receita',
      '= Receita Líquida',
      '(-) Custo das Mercadorias Vendidas',
      '= Lucro Bruto',
      '(-) Despesas Operacionais',
    ];
    const s = report.summary;
    rows.push(['Receita Bruta de Vendas', s.receitaBruta]);
    rows.push(['(-) Deduções da Receita', -s.deducoes]);
    rows.push(['= Receita Líquida', s.receitaLiquida]);
    rows.push(['(-) Custo das Mercadorias Vendidas (CMV)', -s.cmv]);
    rows.push(['= Lucro Bruto', s.lucroBruto]);
    rows.push(['(-) Despesas Administrativas', -s.despesasAdministrativas]);
    rows.push(['(-) Despesas com Vendas', -s.despesasVendas]);
    rows.push(['(-) Despesas Financeiras', -s.despesasFinanceiras]);
    rows.push(['(+) Receitas Financeiras', s.receitasFinanceiras]);
    rows.push(['(+) Outras Receitas', s.outrasReceitas]);
    rows.push(['(-) Outras Despesas', -s.outrasDespesas]);
    rows.push(['= Resultado antes dos Tributos', s.resultadoAntesTributos]);
    rows.push(['(-) Tributos sobre o Lucro', -s.tributos]);
    rows.push(['= RESULTADO LÍQUIDO DO EXERCÍCIO', s.resultadoLiquido]);
    rows.push([`Margem líquida sobre a receita: ${s.margemLiquida}%`, null]);

    void order;

    return [
      {
        title: 'Demonstração do Resultado do Exercício',
        columns: [
          { header: 'Descrição', width: '4' },
          { header: 'Valor', width: '1', align: 'right' },
        ],
        rows,
      },
    ];
  }

  private async ledgerTables(companyId: string, filters: ExportFilters): Promise<Table[]> {
    const report = await this.reports.ledger(companyId, {
      accountId: filters.accountId,
      from: filters.from,
      to: filters.to,
      periodId: filters.periodId,
    } as any);

    return [
      {
        title: `Livro Razão — ${report.account.code} ${report.account.name}`,
        columns: [
          { header: 'Data', width: '56' },
          { header: 'Nº', width: '40', align: 'center' },
          { header: 'Histórico', width: '3' },
          { header: 'Débito', width: '1', align: 'right' },
          { header: 'Crédito', width: '1', align: 'right' },
          { header: 'Saldo', width: '1', align: 'right' },
        ],
        rows: report.lines.map((line) => [
          formatIsoDateBR(line.date),
          String(line.entryNumber),
          line.history,
          line.debit,
          line.credit,
          line.balance,
        ]),
        footer: [
          'TOTAIS',
          null,
          null,
          report.totalDebit,
          report.totalCredit,
          report.closingBalance,
        ],
      },
    ];
  }

  private async stockTables(companyId: string): Promise<Table[]> {
    const summary = await this.products.summary(companyId);
    return [
      {
        title: 'Relatório de Estoque',
        columns: [
          { header: 'Código', width: '60' },
          { header: 'Produto', width: '3' },
          { header: 'Categoria', width: '1.5' },
          { header: 'Un.', width: '30', align: 'center' },
          { header: 'Quantidade', width: '1', align: 'right' },
          { header: 'Custo médio', width: '1', align: 'right' },
          { header: 'Valor total', width: '1', align: 'right' },
        ],
        rows: summary.rows.map((row) => [
          row.code,
          row.name,
          row.category,
          row.unit,
          row.quantity,
          row.averageCost,
          row.stockValue,
        ]),
        footer: ['TOTAL', null, null, null, null, null, summary.totalValue],
      },
    ];
  }

  private async assetsTables(companyId: string): Promise<Table[]> {
    const data = await this.assets.list(companyId, {});
    return [
      {
        title: 'Relatório de Ativos',
        columns: [
          { header: 'Código', width: '44' },
          { header: 'Ativo', width: '88' },
          { header: 'Categoria', width: '72' },
          { header: 'Aquisição', width: '46' },
          { header: 'Custo', width: '42', align: 'right' },
          { header: 'Depreciação', width: '50', align: 'right' },
          { header: 'Valor líquido', width: '52', align: 'right' },
          { header: 'Situação', width: '41' },
        ],
        rows: data.rows.map((row) => [
          row.code,
          row.name,
          row.categoryLabel,
          formatIsoDateBR(row.acquisitionDate.toISOString?.() ?? String(row.acquisitionDate)),
          row.acquisitionValue,
          row.accumulatedDepreciation,
          row.bookValue,
          row.status,
        ]),
        footer: [
          'TOTAIS',
          null,
          null,
          null,
          data.totals.cost,
          data.totals.accumulatedDepreciation,
          data.totals.bookValue,
          null,
        ],
      },
    ];
  }

  async export(
    companyId: string,
    report: string,
    format: 'xlsx' | 'pdf',
    filters: ExportFilters,
  ) {
    const company = await this.company(companyId);
    let tables: Table[];
    let title: string;

    switch (report) {
      case 'journal':
        title = 'Livro Diário';
        tables = await this.journalTables(companyId, filters);
        break;
      case 'trial-balance':
        title = 'Balancete de Verificação';
        tables = await this.trialBalanceTables(companyId, filters);
        break;
      case 'balance-sheet':
        title = 'Balanço Patrimonial';
        tables = await this.balanceSheetTables(companyId, filters);
        break;
      case 'dre':
        title = 'DRE — Demonstração do Resultado do Exercício';
        tables = await this.dreTables(companyId, filters);
        break;
      case 'ledger':
        title = 'Livro Razão';
        tables = await this.ledgerTables(companyId, filters);
        break;
      case 'stock':
        title = 'Relatório de Estoque';
        tables = await this.stockTables(companyId);
        break;
      case 'assets':
        title = 'Relatório de Ativos';
        tables = await this.assetsTables(companyId);
        break;
      case 'accounts': {
        title = 'Plano de Contas';
        const accounts = await this.prisma.account.findMany({
          where: { companyId },
          orderBy: { code: 'asc' },
        });
        tables = [
          {
            title: 'Plano de Contas',
            columns: [
              { header: 'Código', width: '70' },
              { header: 'Nome', width: '3' },
              { header: 'Classificação', width: '1.4' },
              { header: 'Natureza', width: '1' },
              { header: 'Situação', width: '60' },
            ],
            rows: accounts.map((account) => [
              account.code,
              account.name,
              account.classification,
              account.nature,
              account.active ? 'Ativa' : 'Inativa',
            ]),
          },
        ];
        break;
      }
      default:
        throw new BadRequestException('Relatório desconhecido para exportação.');
    }

    const subtitle = this.periodLabel(filters);
    const buffer = format === 'xlsx'
      ? await this.buildWorkbook(company, title, subtitle, tables)
      : await this.buildPdf(company, title, subtitle, tables);

    const reportLabel = REPORT_FILE_LABELS[report] ?? 'Relatório';
    const companyLabel = safeFilePart(company.tradeName || company.legalName) || 'Empresa';
    const fileDate = formatDateTimeBR(new Date()).replace(/\//g, '-');

    return {
      buffer,
      filename: `${reportLabel} - ${companyLabel} - ${fileDate}.${format}`,
      contentType:
        format === 'xlsx'
          ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
          : 'application/pdf',
    };
  }
}
