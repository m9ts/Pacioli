import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

interface SendMailInput {
  to: { email: string; name?: string };
  subject: string;
  html: string;
  text: string;
}

/**
 * Envio de e-mail transacional via API HTTP do Brevo.
 * O plano free do Render bloqueia SMTP, por isso usamos HTTPS.
 * Sem BREVO_API_KEY/MAIL_FROM o envio é ignorado (registro não falha).
 */
@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(private readonly config: ConfigService) {}

  get enabled() {
    return Boolean(this.config.get('BREVO_API_KEY') && this.config.get('MAIL_FROM'));
  }

  async send(input: SendMailInput): Promise<boolean> {
    const apiKey = this.config.get<string>('BREVO_API_KEY');
    const from = this.config.get<string>('MAIL_FROM');

    if (!apiKey || !from) {
      this.logger.warn(
        `Brevo não configurado: "${input.subject}" para ${input.to.email} não foi enviado.`,
      );
      return false;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);

    try {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': apiKey,
          'content-type': 'application/json',
          accept: 'application/json',
        },
        body: JSON.stringify({
          sender: {
            email: from,
            name: this.config.get<string>('MAIL_FROM_NAME', 'Pacioli'),
          },
          to: [{ email: input.to.email, name: input.to.name ?? input.to.email }],
          subject: input.subject,
          htmlContent: input.html,
          textContent: input.text,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const body = await response.text().catch(() => '');
        this.logger.error(
          `Brevo respondeu ${response.status} ao enviar "${input.subject}": ${body.slice(0, 300)}`,
        );
        return false;
      }

      return true;
    } catch (error) {
      this.logger.error(`Falha ao enviar "${input.subject}": ${(error as Error).message}`);
      return false;
    } finally {
      clearTimeout(timeout);
    }
  }
}
