interface MailContent {
  subject: string;
  html: string;
  text: string;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function layout(options: {
  title: string;
  greeting: string;
  paragraphs: string[];
  ctaLabel: string;
  ctaUrl: string;
  note: string;
}) {
  const { title, greeting, paragraphs, ctaLabel, ctaUrl, note } = options;
  return `<!doctype html>
<html lang="pt-BR">
  <body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">
            <tr>
              <td style="background:#0f172a;padding:20px 28px;">
                <span style="font-size:20px;font-weight:bold;color:#ffffff;letter-spacing:0.5px;">Pacioli</span>
                <span style="display:block;font-size:12px;color:#cbd5e1;margin-top:2px;">Simulador de contabilidade empresarial</span>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <h1 style="margin:0 0 16px;font-size:20px;line-height:1.3;color:#0f172a;">${escapeHtml(title)}</h1>
                <p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:#334155;">${escapeHtml(greeting)}</p>
                ${paragraphs
                  .map(
                    (paragraph) =>
                      `<p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:#334155;">${escapeHtml(paragraph)}</p>`,
                  )
                  .join('\n                ')}
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;">
                  <tr>
                    <td style="border-radius:8px;background:#c9a227;">
                      <a href="${escapeHtml(ctaUrl)}" style="display:inline-block;padding:12px 22px;font-size:15px;font-weight:bold;color:#0f172a;text-decoration:none;">${escapeHtml(ctaLabel)}</a>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#64748b;">${escapeHtml(note)}</p>
                <p style="margin:0;font-size:12px;line-height:1.6;color:#94a3b8;word-break:break-all;">${escapeHtml(ctaUrl)}</p>
              </td>
            </tr>
            <tr>
              <td style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:16px 28px;">
                <p style="margin:0;font-size:12px;line-height:1.5;color:#64748b;">
                  Este e-mail foi enviado automaticamente pelo Pacioli. Se você não reconhece este cadastro, ignore a mensagem.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function confirmationEmail(name: string, url: string): MailContent {
  const firstName = name.trim().split(/\s+/)[0] || 'estudante';
  return {
    subject: 'Confirme seu e-mail no Pacioli',
    html: layout({
      title: 'Seu cadastro foi concluído',
      greeting: `Olá, ${firstName}!`,
      paragraphs: [
        'Sua conta no Pacioli foi criada com sucesso. Para confirmar que este e-mail é seu e liberar a recuperação de senha, clique no botão abaixo.',
        'Se você começou como visitante e clicou em "Salvar meus dados", suas empresas e lançamentos continuam exatamente como estavam.',
      ],
      ctaLabel: 'Confirmar e-mail',
      ctaUrl: url,
      note: 'O link é válido por 24 horas. Se ele expirar, entre no site e peça um novo envio.',
    }),
    text: [
      `Olá, ${firstName}!`,
      '',
      'Sua conta no Pacioli foi criada com sucesso.',
      'Confirme seu e-mail acessando o link abaixo (válido por 24 horas):',
      url,
      '',
      'Se você não reconhece este cadastro, ignore esta mensagem.',
    ].join('\n'),
  };
}

export function passwordResetEmail(name: string, url: string): MailContent {
  const firstName = name.trim().split(/\s+/)[0] || 'estudante';
  return {
    subject: 'Redefinição de senha do Pacioli',
    html: layout({
      title: 'Redefinir sua senha',
      greeting: `Olá, ${firstName}!`,
      paragraphs: [
        'Recebemos um pedido para redefinir a senha da sua conta no Pacioli.',
        'Clique no botão abaixo para criar uma nova senha. Nenhuma alteração foi feita até você concluir o processo.',
      ],
      ctaLabel: 'Criar nova senha',
      ctaUrl: url,
      note: 'O link é válido por 1 hora e só pode ser usado uma vez. Se você não pediu a redefinição, ignore esta mensagem.',
    }),
    text: [
      `Olá, ${firstName}!`,
      '',
      'Recebemos um pedido para redefinir a senha da sua conta no Pacioli.',
      'Crie uma nova senha acessando o link abaixo (válido por 1 hora):',
      url,
      '',
      'Se você não pediu a redefinição, ignore esta mensagem.',
    ].join('\n'),
  };
}
