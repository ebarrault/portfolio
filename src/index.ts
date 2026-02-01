import sgMail from '@sendgrid/mail';
import { readFileSync } from 'fs';
import { join } from 'path';

const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const SENDGRID_TO_EMAIL = process.env.SENDGRID_TO_EMAIL || 'noreply@example.com';

if (SENDGRID_API_KEY) {
  sgMail.setApiKey(SENDGRID_API_KEY);
}

// Lire le fichier HTML
const indexHtml = readFileSync(join(import.meta.dir, 'index.html'), 'utf-8');

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    // Route pour l'API de contact
    if (url.pathname === '/api/contact' && req.method === 'POST') {
      try {
        const body = await req.json();
        const { name, email, message } = body;

        // Validation
        if (!name || !email || !message) {
          return new Response(
            JSON.stringify({ error: 'Tous les champs sont requis' }),
            { status: 400, headers: { 'Content-Type': 'application/json' } }
          );
        }

        // Envoi de l'email via SendGrid
        if (!SENDGRID_API_KEY) {
          console.error('SENDGRID_API_KEY n\'est pas définie');
          return new Response(
            JSON.stringify({ error: 'Configuration serveur manquante' }),
            { status: 500, headers: { 'Content-Type': 'application/json' } }
          );
        }

        const msg = {
          to: SENDGRID_TO_EMAIL, // Votre email de réception
          from: "erwan64190@gmail.com", // Email vérifié dans SendGrid
          subject: `Nouveau message de contact de ${name}`,
          text: `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
          html: `
            <h2>Nouveau message de contact</h2>
            <p><strong>Nom:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
          `,
        };

        await sgMail.send(msg);

        return new Response(
          JSON.stringify({ success: true, message: 'Message envoyé avec succès!' }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      } catch (error) {
        console.error('Erreur lors de l\'envoi de l\'email:', error);
        return new Response(
          JSON.stringify({ error: 'Erreur lors de l\'envoi du message' }),
          { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }

    // Route par défaut pour servir le HTML
    if (url.pathname === '/') {
      return new Response(indexHtml, {
        headers: { 'Content-Type': 'text/html' },
      });
    }

    return new Response('Not Found', { status: 404 });
  },
});

console.log(`Listening on ${server.url}`);