"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Handshake,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Upload,
  X,
} from "lucide-react";
import { useLanguage } from "@/src/context/LanguageContext";
import {
  CULTURE_PILLARS,
  DEPARTMENTS,
  HIRING_STEPS,
  type CulturePillar,
  type DepartmentKey,
} from "@/src/data/careers";
import { submitApplicationAction } from "@/src/services/custom/careers.service";
import type { IJobOpening } from "@/src/types/careers.types";

export interface CareersPageViewProps {
  initialJobs: IJobOpening[];
  initialError?: string | null;
}

const MAX_CV_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_CV_EXTENSIONS = [".pdf", ".doc", ".docx"];
const GENERAL_APPLICATION_VALUE = "General Application";

interface ApplicationFormState {
  fullName: string;
  phone: string;
  email: string;
  position: string;
  experienceYears: string;
  portfolioUrl: string;
  coverNote: string;
}

type FormErrors = Partial<Record<keyof ApplicationFormState | "cvFile", string>>;

const INITIAL_FORM: ApplicationFormState = {
  fullName: "",
  phone: "",
  email: "",
  position: GENERAL_APPLICATION_VALUE,
  experienceYears: "",
  portfolioUrl: "",
  coverNote: "",
};

function renderCultureIcon(iconName: CulturePillar["iconName"]) {
  const cls = "h-5 w-5 text-[#C81E2B]";
  switch (iconName) {
    case "building":
      return <Building2 className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "trending":
      return <TrendingUp className={cls} aria-hidden="true" />;
    case "handshake":
      return <Handshake className={cls} aria-hidden="true" />;
  }
}

export default function CareersPageView({
  initialJobs,
  initialError = null,
}: CareersPageViewProps) {
  const { lang } = useLanguage();
  const isBn = lang === "bn";
  const pick = (en: string, bn: string) => (isBn ? bn : en);

  const [activeDept, setActiveDept] = useState<DepartmentKey>("all");
  const [expandedJobs, setExpandedJobs] = useState<Record<string, boolean>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<ApplicationFormState>(INITIAL_FORM);
  const [selectedJobOpeningId, setSelectedJobOpeningId] = useState<
    string | null
  >(null);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedPosition, setSubmittedPosition] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredJobs = useMemo(() => {
    if (activeDept === "all") return initialJobs;
    return initialJobs.filter((job) => job.department === activeDept);
  }, [activeDept, initialJobs]);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isModalOpen]);

  const toggleJobDetails = (id: string) => {
    setExpandedJobs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openApplicationModal = (
    positionTitle: string,
    jobOpeningId: string | null = null
  ) => {
    setForm({
      ...INITIAL_FORM,
      position: positionTitle,
    });
    setSelectedJobOpeningId(jobOpeningId);
    setCvFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setErrors({});
    setSubmitError(null);
    setSubmittedPosition(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const scrollToPositions = () => {
    const el = document.getElementById("open-positions");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleFieldChange = (
    field: keyof ApplicationFormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setCvFile(null);
      return;
    }

    const lowerName = file.name.toLowerCase();
    const hasValidExtension = ALLOWED_CV_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext)
    );

    if (!hasValidExtension) {
      setCvFile(null);
      setErrors((prev) => ({
        ...prev,
        cvFile: pick(
          "Please upload a .pdf, .doc, or .docx file.",
          "অনুগ্রহ করে .pdf, .doc অথবা .docx ফাইল আপলোড করুন।"
        ),
      }));
      return;
    }

    if (file.size > MAX_CV_SIZE_BYTES) {
      setCvFile(null);
      setErrors((prev) => ({
        ...prev,
        cvFile: pick(
          "File size must be 5MB or less.",
          "ফাইলের আকার সর্বোচ্চ ৫ মেগাবাইট (5MB) হতে পারবে।"
        ),
      }));
      return;
    }

    setCvFile(file);
    setErrors((prev) => ({ ...prev, cvFile: undefined }));
  };

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = pick(
        "Full name is required.",
        "আপনার পূর্ণ নাম লিখুন।"
      );
    }

    const phoneCleaned = form.phone.trim();
    if (!phoneCleaned) {
      nextErrors.phone = pick(
        "Phone number is required.",
        "মোবাইল নম্বর প্রদান করুন।"
      );
    } else if (!/^[+\d\s()-]{8,20}$/.test(phoneCleaned)) {
      nextErrors.phone = pick(
        "Please enter a valid phone number.",
        "অনুগ্রহ করে একটি সঠিক মোবাইল নম্বর দিন।"
      );
    }

    const emailCleaned = form.email.trim();
    if (!emailCleaned) {
      nextErrors.email = pick(
        "Email address is required.",
        "ইমেইল ঠিকানা প্রদান করুন।"
      );
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailCleaned)) {
      nextErrors.email = pick(
        "Please enter a valid email address.",
        "অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন।"
      );
    }

    if (!form.position.trim()) {
      nextErrors.position = pick(
        "Please select a position.",
        "অনুগ্রহ করে একটি পদ নির্বাচন করুন।"
      );
    }

    if (!form.experienceYears.trim()) {
      nextErrors.experienceYears = pick(
        "Years of experience is required.",
        "অভিজ্ঞতার বছর উল্লেখ করুন।"
      );
    }

    if (form.portfolioUrl.trim()) {
      try {
        new URL(form.portfolioUrl.trim());
      } catch {
        nextErrors.portfolioUrl = pick(
          "Please enter a valid URL (including https://).",
          "অনুগ্রহ করে সঠিক লিংক দিন (https:// সহ)।"
        );
      }
    }

    if (!cvFile) {
      nextErrors.cvFile = pick(
        "Please attach your CV / Resume (.pdf, .doc, .docx).",
        "অনুগ্রহ করে আপনার সিভি / জীবনবৃত্তান্ত সংযুক্ত করুন।"
      );
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const payload = new FormData();
      if (selectedJobOpeningId) {
        payload.append("jobOpeningId", selectedJobOpeningId);
      }
      payload.append("fullName", form.fullName.trim());
      payload.append("phone", form.phone.trim());
      payload.append("email", form.email.trim());
      payload.append("position", form.position.trim());
      payload.append("experienceYears", form.experienceYears.trim());
      if (form.portfolioUrl.trim()) {
        payload.append("portfolioUrl", form.portfolioUrl.trim());
      }
      if (form.coverNote.trim()) {
        payload.append("coverNote", form.coverNote.trim());
      }
      if (cvFile) {
        payload.append("cv", cvFile);
      }

      const res = await submitApplicationAction(payload);
      if (!res.success) {
        setSubmitError(
          res.message ||
            pick(
              "Failed to submit your application. Please try again.",
              "আপনার আবেদন জমা দিতে ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
            )
        );
        return;
      }

      setSubmittedPosition(form.position);
    } catch {
      setSubmitError(
        pick(
          "An unexpected error occurred while submitting your application. Please try again.",
          "আবেদন জমা দেওয়ার সময় একটি অপ্রত্যাশিত ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const getPositionLabel = (job: IJobOpening) =>
    isBn ? job.titleBn : job.titleEn;

  const selectedPositionDisplay = useMemo(() => {
    if (submittedPosition === GENERAL_APPLICATION_VALUE) {
      return isBn ? "সাধারণ আবেদন (General CV)" : "General Application";
    }
    const found = initialJobs.find((j) => j.titleEn === submittedPosition);
    if (found) return isBn ? found.titleBn : found.titleEn;
    return submittedPosition ?? "";
  }, [submittedPosition, isBn, initialJobs]);

  return (
    <div
      className={`min-h-screen bg-white text-[#0F2442] ${
        isBn ? "font-[var(--font-bn)] tracking-normal" : ""
      }`}
    >
      {/* 1. Minimal Hero Header */}
      <section
        data-living-section="careers-hero"
        data-living-label-en="Overview"
        data-living-label-bn="ক্যারিয়ার"
        className="relative overflow-hidden border-b border-slate-200 bg-white pt-10 pb-14 md:pt-16 md:pb-20"
      >
        <span
          aria-hidden="true"
          className="living-rule-x pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full bg-gradient-to-r from-[#C81E2B]/70 via-[#0F2442]/15 to-transparent"
        />
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-slate-400"
          >
            <Link
              href="/"
              className="rounded transition-colors hover:text-[#0F2442] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/20"
            >
              {pick("Home", "হোম")}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-slate-600">
              {pick("Careers", "ক্যারিয়ার")}
            </span>
          </nav>

          {/* Identity Tag with Red Dot */}
          <div className="mb-4 flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#C81E2B]"
            />
            <span
              className={`text-[11px] font-semibold uppercase text-slate-500 ${
                isBn ? "tracking-normal" : "font-mono tracking-[0.2em]"
              }`}
            >
              {pick(
                "CAREERS AT BTS DEVELOPER'S LTD",
                "বিটিএস ডেভেলপারস লিমিটেডে ক্যারিয়ার"
              )}
            </span>
          </div>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1
                className={`text-4xl font-bold leading-[1.12] text-[#0B1648] sm:text-5xl lg:text-[54px] ${
                  isBn ? "tracking-normal" : "tracking-tight"
                }`}
              >
                {pick(
                  "Build Landmarks That Last Generations",
                  "আগামী প্রজন্মের স্থাপত্য গড়ুন আমাদের সাথে"
                )}
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                {pick(
                  "Since 2007, BTS Developer's LTD has shaped Feni's skyline with structural integrity and client trust. Join our engineers, architects, and client advisors.",
                  "২০০৭ সাল থেকে ফেনীতে নিরাপদ ও মানসম্মত আবাসন নির্মাণে অগ্রণী বিটিএস ডেভেলপারস লিমিটেড। আমাদের প্রকৌশলী, স্থপতি ও প্রজেক্ট টিমে যোগ দিন।"
                )}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={scrollToPositions}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C81E2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A61722] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]/40 sm:w-auto"
                >
                  <span>
                    {pick("View Open Positions", "খোলা পদসমূহ দেখুন")}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => openApplicationModal(GENERAL_APPLICATION_VALUE)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#0F2442] bg-white px-5 py-3 text-sm font-semibold text-[#0F2442] transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/30 sm:w-auto"
                >
                  <span>{pick("Send General CV", "সাধারণ সিভি পাঠান")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Work With Us (4-Card Culture Grid) */}
      <section
        data-living-section="careers-culture"
        data-living-label-en="Culture"
        data-living-label-bn="কর্মপরিবেশ"
        className="relative overflow-hidden border-b border-slate-200 bg-slate-50 py-16 md:py-20"
      >
        <div className="living-rise mx-auto max-w-7xl px-5 md:px-10">
          <div className="mb-10 max-w-2xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#C81E2B]" />
              <span
                className={`text-xs font-bold uppercase text-[#C81E2B] ${
                  isBn ? "tracking-normal" : "tracking-[0.2em]"
                }`}
              >
                {pick("WHY WORK WITH US", "আমাদের সাথে কেন কাজ করবেন")}
              </span>
            </div>
            <h2
              className={`text-2xl font-bold text-[#0B1648] sm:text-3xl ${
                isBn ? "tracking-normal" : "tracking-tight"
              }`}
            >
              {pick(
                "A Culture Built on Craft, Integrity & Growth",
                "দক্ষতা, সততা ও উন্নতির ওপর ভিত্তি করে গড়ে ওঠা কর্মপরিবেশ"
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CULTURE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#0F2442]/30"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
                  {renderCultureIcon(pillar.iconName)}
                </div>
                <h3 className="mb-2 text-lg font-bold text-[#0B1648]">
                  {pick(pillar.titleEn, pillar.titleBn)}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {pick(pillar.descEn, pillar.descBn)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Open Positions (Filterable by Department) */}
      <section
        id="open-positions"
        data-living-section="careers-positions"
        data-living-label-en="Openings"
        data-living-label-bn="পদসমূহ"
        className="relative bg-white py-16 md:py-24"
      >
        <span
          aria-hidden="true"
          className="living-rule-x pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#C81E2B] via-[#0F2442]/20 to-transparent"
        />
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#C81E2B]" />
                <span
                  className={`text-xs font-bold uppercase text-[#C81E2B] ${
                    isBn ? "tracking-normal" : "tracking-[0.2em]"
                  }`}
                >
                  {pick("OPEN POSITIONS", "বর্তমান নিয়োগ বিজ্ঞপ্তি")}
                </span>
              </div>
              <h2
                className={`text-2xl font-bold text-[#0B1648] sm:text-3xl ${
                  isBn ? "tracking-normal" : "tracking-tight"
                }`}
              >
                {pick("Current Opportunities in Feni", "ফেনীতে বর্তমান চাকরির সুযোগ")}
              </h2>
            </div>

            {/* Department Filter Pills */}
            <div
              role="tablist"
              aria-label={pick("Filter by department", "বিভাগ অনুযায়ী ফিল্টার")}
              className="flex flex-wrap gap-2"
            >
              {DEPARTMENTS.map((dept) => {
                const isActive = activeDept === dept.key;
                return (
                  <button
                    key={dept.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveDept(dept.key)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/30 sm:text-sm ${
                      isActive
                        ? "border-[#0B1648] bg-[#0B1648] text-white"
                        : "border-slate-200 bg-slate-50 text-[#0F2442] hover:border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    {pick(dept.labelEn, dept.labelBn)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Job Cards */}
          <div className="space-y-5">
            {initialError && initialJobs.length === 0 ? (
              <div
                role="alert"
                className="rounded-xl border border-[#C81E2B]/25 bg-red-50/70 p-6 text-center sm:p-8"
              >
                <p className="text-base font-semibold text-[#0B1648]">
                  {pick(
                    "Unable to load current openings right now.",
                    "এই মুহূর্তে বর্তমান নিয়োগ বিজ্ঞপ্তিগুলো লোড করা যাচ্ছে না।"
                  )}
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  {pick(
                    "Please try refreshing the page or send us your General CV directly.",
                    "অনুগ্রহ করে পেজটি রিফ্রেশ করুন অথবা সরাসরি আপনার সাধারণ সিভি পাঠান।"
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => openApplicationModal(GENERAL_APPLICATION_VALUE)}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#C81E2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A61722]"
                >
                  <span>{pick("Send General CV", "সাধারণ সিভি পাঠান")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
                <p className="text-base font-semibold text-[#0B1648]">
                  {activeDept === "all"
                    ? pick(
                        "No open positions listed at the moment.",
                        "এই মুহূর্তে কোনো সক্রিয় নিয়োগ বিজ্ঞপ্তি নেই।"
                      )
                    : pick(
                        "No open positions in this department right now.",
                        "এই বিভাগে বর্তমানে কোনো খোলা পদ নেই।"
                      )}
                </p>
                <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
                  {pick(
                    "You can still share your CV for future openings with our team in Feni.",
                    "ভবিষ্যতের সুযোগের জন্য আপনি আমাদের ফেনী টিমের কাছে আপনার সিভি পাঠিয়ে রাখতে পারেন।"
                  )}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  {activeDept !== "all" && (
                    <button
                      type="button"
                      onClick={() => setActiveDept("all")}
                      className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0F2442] transition-colors hover:bg-slate-100"
                    >
                      {pick("View All Departments", "সকল বিভাগ দেখুন")}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openApplicationModal(GENERAL_APPLICATION_VALUE)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B1648] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0F2442]"
                  >
                    <span>{pick("Send General CV", "সাধারণ সিভি পাঠান")}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              filteredJobs.map((job) => {
                const isExpanded = Boolean(expandedJobs[job.id]);
                return (
                  <article
                    key={job.id}
                    className="rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#0F2442]/30 sm:p-7"
                  >
                    <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-[#0B1648]">
                            {pick(job.departmentLabelEn, job.departmentLabelBn)}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                            <MapPin className="h-3.5 w-3.5 text-[#C81E2B]" aria-hidden="true" />
                            {pick(job.locationEn, job.locationBn)}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                            <Briefcase className="h-3.5 w-3.5 text-[#0F2442]" aria-hidden="true" />
                            {pick(job.employmentTypeEn, job.employmentTypeBn)}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                            <Clock className="h-3.5 w-3.5 text-[#0F2442]" aria-hidden="true" />
                            {pick(job.experienceEn, job.experienceBn)}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-[#0B1648]">
                          {getPositionLabel(job)}
                        </h3>

                        <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
                          {pick(job.summaryEn, job.summaryBn)}
                        </p>
                      </div>

                      <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:pt-1">
                        <button
                          type="button"
                          onClick={() => toggleJobDetails(job.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#0F2442] transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2442]/30 sm:w-auto sm:text-sm"
                        >
                          <span>
                            {isExpanded
                              ? pick("Hide Details", "বিস্তারিত লুকান")
                              : pick(
                                  "Responsibilities & Requirements",
                                  "দায়িত্ব ও যোগ্যতা"
                                )}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => openApplicationModal(job.titleEn, job.id)}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C81E2B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#A61722] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E2B]/40 sm:w-auto sm:text-sm"
                        >
                          <span>{pick("Apply Now", "আবেদন করুন")}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Expandable Responsibilities & Requirements */}
                    {isExpanded && (
                      <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 md:grid-cols-2">
                        <div>
                          <h4 className="mb-3 text-sm font-bold uppercase text-[#0B1648]">
                            {pick("Key Responsibilities", "প্রধান দায়িত্বসমূহ")}
                          </h4>
                          <ul className="space-y-2 text-sm text-slate-600">
                            {(isBn
                              ? job.responsibilitiesBn
                              : job.responsibilitiesEn
                            ).map((item, idx) => (
                              <li key={`${job.id}-resp-${idx}`} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E2B]"
                                />
                                <span className="leading-relaxed">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="mb-3 text-sm font-bold uppercase text-[#0B1648]">
                            {pick("Requirements", "প্রয়োজনীয় যোগ্যতা")}
                          </h4>
                          <ul className="space-y-2 text-sm text-slate-600">
                            {(isBn ? job.requirementsBn : job.requirementsEn).map(
                              (item, idx) => (
                                <li key={`${job.id}-req-${idx}`} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F2442]"
                                  />
                                  <span className="leading-relaxed">{item}</span>
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* 4. Simple 4-Step Hiring Process Strip */}
      <section
        data-living-section="careers-process"
        data-living-label-en="Process"
        data-living-label-bn="নিয়োগ প্রক্রিয়া"
        className="relative overflow-hidden border-t border-b border-slate-200 bg-slate-50 py-16 md:py-20"
      >
        <span
          aria-hidden="true"
          className="living-rule-x pointer-events-none absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#C81E2B]/80 via-[#0F2442]/20 to-transparent"
        />
        <div className="living-rise mx-auto max-w-7xl px-5 md:px-10">
          <div className="mb-10 max-w-2xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-7 bg-[#C81E2B]" />
              <span
                className={`text-xs font-bold uppercase text-[#C81E2B] ${
                  isBn ? "tracking-normal" : "tracking-[0.2em]"
                }`}
              >
                {pick("HIRING PROCESS", "নিয়োগ প্রক্রিয়া")}
              </span>
            </div>
            <h2
              className={`text-2xl font-bold text-[#0B1648] sm:text-3xl ${
                isBn ? "tracking-normal" : "tracking-tight"
              }`}
            >
              {pick(
                "Transparent 4-Step Selection",
                "স্বচ্ছ ৪-ধাপের নিয়োগ প্রক্রিয়া"
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HIRING_STEPS.map((item) => (
              <div
                key={item.stepEn}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`text-xs font-bold text-[#C81E2B] ${
                      isBn ? "tracking-normal" : "font-mono tracking-[0.15em]"
                    }`}
                  >
                    {pick(item.stepEn, item.stepBn)}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#0F2442]"
                  />
                </div>
                <h3 className="mb-2 text-base font-bold text-[#0B1648]">
                  {pick(item.titleEn, item.titleBn)}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {pick(item.descEn, item.descBn)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom General CV Callout */}
      <section
        data-living-section="careers-apply"
        data-living-label-en="Connect"
        data-living-label-bn="আবেদন"
        className="relative overflow-hidden bg-white py-14 md:py-16"
      >
        <div className="living-rise mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-xl font-bold text-[#0B1648] sm:text-2xl">
                {pick(
                  "Don't see a role matching your expertise?",
                  "আপনার দক্ষতার সাথে মানানসই পদ খুঁজে পাচ্ছেন না?"
                )}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {pick(
                  "We are always glad to hear from civil engineers, site supervisors, architects, and real estate professionals in Feni.",
                  "ফেনীতে সিভিল ইঞ্জিনিয়ার, সাইট সুপারভাইজার, স্থপতি ও রিয়েল এস্টেট পেশাজীবীদের সিভি আমরা সবসময়ই স্বাগত জানাই।"
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openApplicationModal(GENERAL_APPLICATION_VALUE)}
              className="arch-btn arch-btn-crimson inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0B1648] px-6 py-3 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1648]/40 sm:w-auto"
            >
              <span>{pick("Send General CV", "সাধারণ সিভি পাঠান")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Interactive Application Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1648]/60 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-x-hidden overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
            <button
              type="button"
              onClick={closeModal}
              aria-label={pick("Close modal", "বন্ধ করুন")}
              className="absolute top-4 right-4 rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0B1648]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {submittedPosition ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3
                  id="career-modal-title"
                  className="text-2xl font-bold text-[#0B1648]"
                >
                  {pick(
                    "Application Received",
                    "আপনার আবেদন সফলভাবে জমা হয়েছে"
                  )}
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                  {pick(
                    `Thank you, ${form.fullName}. Your application for "${selectedPositionDisplay}" has been recorded. Our HR team in Feni will review your CV and contact you shortly.`,
                    `ধন্যবাদ, ${form.fullName}। "${selectedPositionDisplay}" পদের জন্য আপনার আবেদন গ্রহণ করা হয়েছে। ফেনীতে আমাদের এইচআর টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।`
                  )}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="inline-flex items-center justify-center rounded-lg bg-[#0B1648] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F2442]"
                  >
                    {pick("Done", "সম্পন্ন")}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6 pr-8">
                  <div className="mb-2 flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#C81E2B]"
                    />
                    <span className="text-xs font-semibold uppercase text-slate-500">
                      {pick("BTS DEVELOPER'S LTD", "বিটিএস ডেভেলপারস লিমিটেড")}
                    </span>
                  </div>
                  <h3
                    id="career-modal-title"
                    className="text-2xl font-bold text-[#0B1648]"
                  >
                    {pick("Job Application Form", "চাকরির আবেদন ফর্ম")}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {pick(
                      "Fill in your details and attach your CV (.pdf, .doc, .docx up to 5MB).",
                      "আপনার তথ্য দিন এবং সিভি সংযুক্ত করুন (.pdf, .doc, .docx সর্বোচ্চ ৫ মেগাবাইট)।"
                    )}
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-[#C81E2B]/30 bg-red-50 px-4 py-3 text-xs font-medium text-[#C81E2B] sm:text-sm"
                    >
                      {submitError}
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="career-full-name"
                        className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
                      >
                        {pick("Full Name *", "পূর্ণ নাম *")}
                      </label>
                      <input
                        id="career-full-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          handleFieldChange("fullName", e.target.value)
                        }
                        placeholder={pick("e.g. Md. Rafiqul Islam", "যেমন: মোঃ রফিকুল ইসলাম")}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F2442] placeholder:text-slate-400 focus:border-[#0F2442] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-[#C81E2B]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="career-phone"
                        className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
                      >
                        {pick("Phone Number *", "মোবাইল নম্বর *")}
                      </label>
                      <input
                        id="career-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          handleFieldChange("phone", e.target.value)
                        }
                        placeholder={pick("+880 1XXX-XXXXXX", "+৮৮০ ১XXX-XXXXXX")}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F2442] placeholder:text-slate-400 focus:border-[#0F2442] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#C81E2B]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="career-email"
                        className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
                      >
                        {pick("Email Address *", "ইমেইল ঠিকানা *")}
                      </label>
                      <input
                        id="career-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        placeholder="name@example.com"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F2442] placeholder:text-slate-400 focus:border-[#0F2442] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#C81E2B]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Position Applied For */}
                    <div>
                      <label
                        htmlFor="career-position"
                        className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
                      >
                        {pick("Position Applied For *", "আবেদনের পদ *")}
                      </label>
                      <select
                        id="career-position"
                        value={form.position}
                        onChange={(e) => {
                          const nextTitle = e.target.value;
                          handleFieldChange("position", nextTitle);
                          const matchedJob = initialJobs.find(
                            (job) => job.titleEn === nextTitle
                          );
                          setSelectedJobOpeningId(matchedJob?.id ?? null);
                        }}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F2442] focus:border-[#0F2442] focus:outline-none"
                      >
                        {initialJobs.map((job) => (
                          <option key={job.id} value={job.titleEn}>
                            {pick(job.titleEn, job.titleBn)}
                          </option>
                        ))}
                        <option value={GENERAL_APPLICATION_VALUE}>
                          {pick(
                            "General Application",
                            "সাধারণ আবেদন (General Application)"
                          )}
                        </option>
                      </select>
                      {errors.position && (
                        <p className="mt-1 text-xs text-[#C81E2B]">
                          {errors.position}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Years of Experience */}
                    <div>
                      <label
                        htmlFor="career-experience"
                        className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
                      >
                        {pick("Years of Experience *", "অভিজ্ঞতার বছর *")}
                      </label>
                      <input
                        id="career-experience"
                        type="text"
                        value={form.experienceYears}
                        onChange={(e) =>
                          handleFieldChange("experienceYears", e.target.value)
                        }
                        placeholder={pick("e.g. 3 years", "যেমন: ৩ বছর")}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F2442] placeholder:text-slate-400 focus:border-[#0F2442] focus:outline-none"
                      />
                      {errors.experienceYears && (
                        <p className="mt-1 text-xs text-[#C81E2B]">
                          {errors.experienceYears}
                        </p>
                      )}
                    </div>

                    {/* Portfolio / LinkedIn URL */}
                    <div>
                      <label
                        htmlFor="career-portfolio"
                        className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
                      >
                        {pick(
                          "Portfolio / LinkedIn URL (Optional)",
                          "পোর্টফোলিও / লিংকডইন লিংক (ঐচ্ছিক)"
                        )}
                      </label>
                      <input
                        id="career-portfolio"
                        type="url"
                        value={form.portfolioUrl}
                        onChange={(e) =>
                          handleFieldChange("portfolioUrl", e.target.value)
                        }
                        placeholder="https://linkedin.com/in/..."
                        className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F2442] placeholder:text-slate-400 focus:border-[#0F2442] focus:outline-none"
                      />
                      {errors.portfolioUrl && (
                        <p className="mt-1 text-xs text-[#C81E2B]">
                          {errors.portfolioUrl}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* CV / Resume File Upload */}
                  <div>
                    <label
                      htmlFor="career-cv"
                      className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
                    >
                      {pick(
                        "CV / Resume (.pdf, .doc, .docx, max 5MB) *",
                        "সিভি / জীবনবৃত্তান্ত (.pdf, .doc, .docx, সর্বোচ্চ ৫ মেগাবাইট) *"
                      )}
                    </label>
                    <div className="flex min-w-0 flex-col gap-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F2442]">
                          {cvFile ? (
                            <FileText className="h-4 w-4 text-[#C81E2B]" aria-hidden="true" />
                          ) : (
                            <Upload className="h-4 w-4" aria-hidden="true" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p
                            title={cvFile?.name}
                            className="truncate text-sm font-medium text-[#0F2442]"
                          >
                            {cvFile
                              ? cvFile.name
                              : pick(
                                  "No file selected",
                                  "কোনো ফাইল নির্বাচন করা হয়নি"
                                )}
                          </p>
                          <p className="text-xs text-slate-500">
                            {cvFile
                              ? `${(cvFile.size / (1024 * 1024)).toFixed(2)} MB`
                              : pick(
                                  "PDF, DOC or DOCX up to 5MB",
                                  "PDF, DOC বা DOCX (সর্বোচ্চ ৫ মেগাবাইট)"
                                )}
                          </p>
                        </div>
                      </div>

                      <input
                        ref={fileInputRef}
                        id="career-cv"
                        type="file"
                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="shrink-0 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2442] transition-colors hover:bg-slate-100"
                      >
                        {cvFile
                          ? pick("Change File", "ফাইল পরিবর্তন করুন")
                          : pick("Choose File", "ফাইল নির্বাচন করুন")}
                      </button>
                    </div>
                    {errors.cvFile && (
                      <p className="mt-1 text-xs text-[#C81E2B]">
                        {errors.cvFile}
                      </p>
                    )}
                  </div>

                  {/* Cover Note */}
                  <div>
                    <label
                      htmlFor="career-cover-note"
                      className="mb-1.5 block text-xs font-semibold text-[#0F2442]"
                    >
                      {pick(
                        "Short Cover Note (Optional)",
                        "সংক্ষিপ্ত কভার নোট (ঐচ্ছিক)"
                      )}
                    </label>
                    <textarea
                      id="career-cover-note"
                      rows={3}
                      value={form.coverNote}
                      onChange={(e) =>
                        handleFieldChange("coverNote", e.target.value)
                      }
                      placeholder={pick(
                        "Briefly share your relevant project experience or availability...",
                        "আপনার প্রাসঙ্গিক প্রকল্পের অভিজ্ঞতা বা কবে যোগদান করতে পারবেন তা সংক্ষেপে লিখুন..."
                      )}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F2442] placeholder:text-slate-400 focus:border-[#0F2442] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="inline-flex w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 sm:w-auto"
                    >
                      {pick("Cancel", "বাতিল")}
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C81E2B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A61722] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      <span>
                        {isSubmitting
                          ? pick("Submitting...", "জমা হচ্ছে...")
                          : pick("Submit Application", "আবেদন জমা দিন")}
                      </span>
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
