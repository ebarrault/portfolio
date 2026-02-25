import { useState } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { useI18n } from "../../contexts/I18nContext";

export function Contact() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const [sending, setSending] = useState(false);
  const titleClass =
    theme === "dark" ? "title-gradient-dark" : "title-gradient-light";
  const formContainerClass =
    theme === "dark" ? "form-container" : "form-container light-mode";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
    if (!name || !email || !message) return;
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Message envoyé avec succès! Je vous répondrai bientôt.");
        form.reset();
      } else {
        alert("Erreur: " + (data.error || "Impossible d'envoyer le message"));
      }
    } catch {
      alert("Une erreur est survenue. Veuillez réessayer plus tard.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="contact"
      className="py-24 bg-white dark:bg-slate-900 relative overflow-hidden show-pattern"
    >
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2
            id="contact-title"
            className={`text-5xl md:text-6xl font-bold mb-4 ${titleClass} transition-all duration-500`}
          >
            {t("contact.title")}
          </h2>
          <div className="w-32 h-1 mx-auto bg-gradient-to-r from-orange-500 via-amber-600 to-amber-800 dark:from-blue-500 dark:via-purple-500 dark:to-pink-500 rounded-full mt-4 transition-all duration-500"
          />
          <p className="text-mode-adaptive mt-6 text-lg">{t("contact.intro")}</p>
        </div>
        <form
          onSubmit={handleSubmit}
          className={`space-y-6 ${formContainerClass} p-10 rounded-3xl shadow-2xl`}
        >
          <div>
            <label htmlFor="name" className="form-label block mb-3 font-semibold">
              {t("contact.name")}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder={t("contact.namePlaceholder")}
              className="form-input w-full p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-300"
            />
          </div>
          <div>
            <label htmlFor="email" className="form-label block mb-3 font-semibold">
              {t("contact.email")}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder={t("contact.emailPlaceholder")}
              className="form-input w-full p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-300"
            />
          </div>
          <div>
            <label htmlFor="message" className="form-label block mb-3 font-semibold">
              {t("contact.message")}
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              required
              placeholder={t("contact.messagePlaceholder")}
              className="form-input w-full p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-300 resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="btn-submit w-full text-white py-4 rounded-xl font-semibold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 text-lg disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {sending ? "Envoi en cours..." : t("contact.submit")}
          </button>
        </form>
      </div>
    </section>
  );
}
