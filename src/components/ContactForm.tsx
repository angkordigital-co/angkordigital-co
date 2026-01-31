"use client";

import { useState, FormEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface FormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  general?: string;
}

const serviceOptions = [
  { en: "Web Development", km: "ការអភិវឌ្ឍន៍គេហទំព័រ" },
  { en: "Mobile Development", km: "ការអភិវឌ្ឍន៍កម្មវិធីទូរសព្ទ" },
  { en: "Brand & Identity", km: "ម៉ាក និងអត្តសញ្ញាណ" },
  { en: "UX/UI Design", km: "ការរចនា UX/UI" },
  { en: "Digital Marketing", km: "ទីផ្សារឌីជីថល" },
  { en: "AI & Automation", km: "បញ្ញាសិប្បនិម្មិត និងស្វ័យប្រវត្តិកម្ម" },
  { en: "Other", km: "ផ្សេងទៀត" },
];

export default function ContactForm() {
  const { t, locale } = useLanguage();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
    honeypot: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t("Name is required", "ឈ្មោះចាំបាច់ត្រូវបំពេញ");
    } else if (formData.name.trim().length < 2) {
      newErrors.name = t(
        "Name must be at least 2 characters",
        "ឈ្មោះត្រូវមានយ៉ាងហោចណាស់ ២ តួអក្សរ"
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = t("Email is required", "អ៊ីមែលចាំបាច់ត្រូវបំពេញ");
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = t(
        "Please enter a valid email",
        "សូមបញ្ចូលអ៊ីមែលត្រឹមត្រូវ"
      );
    }

    if (!formData.message.trim()) {
      newErrors.message = t("Message is required", "សារចាំបាច់ត្រូវបំពេញ");
    } else if (formData.message.trim().length < 10) {
      newErrors.message = t(
        "Message must be at least 10 characters",
        "សារត្រូវមានយ៉ាងហោចណាស់ ១០ តួអក្សរ"
      );
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit form");
      }

      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        service: "",
        message: "",
        honeypot: "",
      });
    } catch (error) {
      setErrors({
        general:
          error instanceof Error
            ? error.message
            : t(
                "Something went wrong. Please try again.",
                "មានបញ្ហាកើតឡើង។ សូមព្យាយាមម្តងទៀត។"
              ),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-12 px-6">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-success/10 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-success"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-2xl font-display font-bold text-slate-50 mb-4">
          {t("Message Sent!", "សារត្រូវបានផ្ញើ!")}
        </h3>
        <p className="text-slate-400 mb-8">
          {t(
            "Thank you for reaching out. We'll get back to you within 24 hours.",
            "សូមអរគុណសម្រាប់ការទាក់ទង។ យើងនឹងឆ្លើយតបក្នុងរយៈពេល ២៤ម៉ោង។"
          )}
        </p>
        <button
          onClick={() => setIsSuccess(false)}
          className="px-6 py-3 border border-navy-700 text-slate-200 rounded-lg hover:border-solar-500/50 transition-colors"
        >
          {t("Send Another Message", "ផ្ញើសារមួយទៀត")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {errors.general && (
        <div className="p-4 rounded-lg bg-error/10 border border-error/20 text-error">
          {errors.general}
        </div>
      )}

      {/* Honeypot field - hidden from users, catches bots */}
      <input
        type="text"
        name="honeypot"
        value={formData.honeypot}
        onChange={handleChange}
        className="absolute opacity-0 h-0 w-0 pointer-events-none"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-slate-300 mb-2"
          >
            {t("Name", "ឈ្មោះ")} <span className="text-error">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-navy-800/50 border rounded-lg text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-solar-500/50 transition-colors ${
              errors.name ? "border-error" : "border-navy-700"
            }`}
            placeholder={t("Your name", "ឈ្មោះរបស់អ្នក")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-sm text-error">
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-300 mb-2"
          >
            {t("Email", "អ៊ីមែល")} <span className="text-error">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-navy-800/50 border rounded-lg text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-solar-500/50 transition-colors ${
              errors.email ? "border-error" : "border-navy-700"
            }`}
            placeholder={t("your@email.com", "your@email.com")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-sm text-error">
              {errors.email}
            </p>
          )}
        </div>

        {/* Company */}
        <div>
          <label
            htmlFor="company"
            className="block text-sm font-medium text-slate-300 mb-2"
          >
            {t("Company", "ក្រុមហ៊ុន")}
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-navy-800/50 border border-navy-700 rounded-lg text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-solar-500/50 transition-colors"
            placeholder={t("Your company name", "ឈ្មោះក្រុមហ៊ុនរបស់អ្នក")}
          />
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-slate-300 mb-2"
          >
            {t("Phone", "ទូរសព្ទ")}
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-navy-800/50 border border-navy-700 rounded-lg text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-solar-500/50 transition-colors"
            placeholder={t("+855 XX XXX XXXX", "+855 XX XXX XXXX")}
          />
        </div>
      </div>

      {/* Service */}
      <div>
        <label
          htmlFor="service"
          className="block text-sm font-medium text-slate-300 mb-2"
        >
          {t("Service Interest", "សេវាកម្មដែលចាប់អារម្មណ៍")}
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-navy-800/50 border border-navy-700 rounded-lg text-slate-50 focus:outline-none focus:ring-2 focus:ring-solar-500/50 transition-colors"
        >
          <option value="">{t("Select a service", "org org org org org org org org org org org org org org org org org org org org org org org org ")}</option>
          {serviceOptions.map((option) => (
            <option key={option.en} value={option.en}>
              {locale === "km" ? option.km : option.en}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-slate-300 mb-2"
        >
          {t("Message", "សារ")} <span className="text-error">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className={`w-full px-4 py-3 bg-navy-800/50 border rounded-lg text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-solar-500/50 transition-colors resize-none ${
            errors.message ? "border-error" : "border-navy-700"
          }`}
          placeholder={t(
            "Tell us about your project...",
            "ប្រាប់យើងអំពីគម្រោងរបស់អ្នក..."
          )}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-error">
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-6 py-4 bg-solar-500 hover:bg-solar-400 text-navy-950 font-semibold rounded-lg transition-all duration-300 hover:shadow-glow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            {t("Sending...", "កំពុងផ្ញើ...")}
          </>
        ) : (
          <>
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            {t("Send Message", "ផ្ញើសារ")}
          </>
        )}
      </button>
    </form>
  );
}
