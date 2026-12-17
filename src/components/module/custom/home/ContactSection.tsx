"use client";

import React, { useEffect, useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/src/config/site.config";
import { useLanguage } from "@/src/context/LanguageContext";
import Reveal from "@/src/components/module/custom/common/Reveal";
import ArchitecturalGridLines from "@/src/components/module/custom/common/ArchitecturalGridLines";

export default function ContactSection() {
  const { t, selectedProject } = useLanguage();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedProject) {
      setInterest(selectedProject);
      setSubmitted(false);
    }
  }, [selectedProject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail) {
      setError(t.contact.validationRequired);
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailOk) {
      setError(t.contact.validationEmail);
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setEmail("");
    setInterest("");
    setMessage("");
    setError("");
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="relative z-25 w-full border-t border-slate-200 bg-[#F8FAFC] px-5 py-24 sm:px-8 lg:px-12"
    >
      <ArchitecturalGridLines />
      <div className="relative z-10 mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#C81E2B]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-[#0F2442]">
                {t.contact.eyebrow}
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#0F2442] sm:text-4xl">
              {t.contact.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.contact.sub}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Corporate Office Details & Styled Location Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F2442] text-white">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0F2442]">
                      {t.contact.officeCardTitle}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">
                      {t.brand.groupSub}
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-[#C81E2B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.contact.officeAddressLabel}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[#0F2442]">
                      {t.contact.officeAddress}
                    </p>
                  </div>
                </div>

                {/* Direct Phone Numbers */}
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-1 h-5 w-5 shrink-0 text-[#1D4ED8]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.contact.phoneLabel}
                    </p>
                    <div className="mt-1 space-y-1">
                      {t.contact.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/\s+/g, "")}`}
                          className="block text-sm font-semibold text-[#0F2442] transition-colors hover:text-[#1D4ED8]"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Official Email */}
                <div className="flex items-start gap-3.5">
                  <Mail
                    className="mt-1 h-5 w-5 shrink-0 text-[#1D4ED8]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.contact.emailLabel}
                    </p>
                    <a
                      href={`mailto:${siteConfig.supportEmail}`}
                      className="mt-1 block text-sm font-semibold text-[#0F2442] transition-colors hover:text-[#1D4ED8]"
                    >
                      {siteConfig.supportEmail}
                    </a>
                  </div>
                </div>

                {/* Visiting Hours */}
                <div className="flex items-start gap-3.5">
                  <Clock
                    className="mt-1 h-5 w-5 shrink-0 text-[#C81E2B]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#0F2442]">
                      {t.contact.hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Styled Architectural Location Card */}
              <div className="relative overflow-hidden rounded-2xl bg-[#0F2442] p-5 text-white">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 80% 20%, #1D4ED8 0%, transparent 60%)",
                  }}
                />
                <div className="relative flex items-start gap-3">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#C81E2B] ring-4 ring-[#C81E2B]/25" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {t.contact.mapTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {t.contact.mapSub}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Consultation & Site Visit Form */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs sm:p-10">
              {submitted ? (
                <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                  <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#0F2442]">
                    {t.contact.success}
                  </h3>
                  {interest && (
                    <p className="mt-2 rounded-full bg-blue-50 px-4 py-1 text-xs font-semibold text-[#1D4ED8]">
                      {interest}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 rounded-none border border-[#0F2442]/20 bg-[#F8FAFC] px-6 py-2.5 text-sm font-semibold text-[#0F2442] transition-all hover:border-[#C81E2B] hover:text-[#C81E2B]"
                  >
                    {t.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F2442]"
                      >
                        {t.contact.name} <span className="text-[#C81E2B]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F2442] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F2442]"
                      >
                        {t.contact.phone} <span className="text-[#C81E2B]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.contact.phonePlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F2442] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F2442]"
                      >
                        {t.contact.email} <span className="text-[#C81E2B]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contact.emailPlaceholder}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F2442] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-interest"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F2442]"
                      >
                        {t.contact.interest}
                      </label>
                      <select
                        id="contact-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F2442] focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                      >
                        <option value="">{t.contact.selectPlaceholder}</option>
                        {t.properties.items.map((prop) => (
                          <option key={prop.id} value={prop.title}>
                            {prop.title}
                          </option>
                        ))}
                        <option value={t.contact.jointVentureOption}>
                          {t.contact.jointVentureOption}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F2442]"
                    >
                      {t.contact.message}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full resize-none rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F2442] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#C81E2B]/30 bg-red-50 px-4 py-3 text-sm font-medium text-[#C81E2B]"
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-[#C81E2B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9F1220] hover:shadow-md hover:shadow-[#C81E2B]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]/40"
                  >
                    <span>{t.contact.submit}</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
