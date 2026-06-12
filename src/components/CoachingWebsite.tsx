"use client";

import Image from "next/image";
import {
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle,
  ChevronDown,
  ClipboardCheck,
  Clock,
  GraduationCap,
  MapPin,
  Menu,
  MessageCircle,
  NotebookPen,
  Phone,
  Star,
  Trophy,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { createContext, FormEvent, ReactNode, useContext, useState } from "react";
import type { Institute } from "@/data/institutes";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses" },
  { label: "Batches", href: "#batches" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#contact" },
];

const InstituteContext = createContext<Institute | null>(null);

function useSiteData() {
  const institute = useContext(InstituteContext);

  if (!institute) {
    throw new Error("CoachingWebsite must be rendered with institute data.");
  }

  const phoneHref = `tel:${institute.phone}`;
  const whatsappHref = `https://wa.me/${institute.whatsapp}?text=Hello%20I%20want%20to%20know%20about%20admission%20and%20batch%20details`;

  return { institute, phoneHref, whatsappHref };
}

function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`px-5 py-12 sm:py-16 lg:py-20 ${className}`}>
      <div className="mx-auto w-full max-w-[1180px]">{children}</div>
    </section>
  );
}

function Pill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-teal-100 bg-white/90 px-3 py-1 text-sm font-semibold text-slate-700 shadow-sm ${className}`}
    >
      {children}
    </span>
  );
}

function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const styles = {
    primary:
      "bg-teal-700 text-white shadow-lg shadow-teal-900/20 hover:bg-teal-800",
    secondary:
      "border border-slate-200 bg-white text-slate-900 shadow-sm hover:border-teal-200 hover:bg-teal-50",
    ghost: "text-teal-800 hover:bg-teal-50",
  };

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

function SmartImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-teal-100 via-amber-50 to-slate-100 ${className}`}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="h-14 w-14 text-teal-700" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="(max-width: 768px) 100vw, 50vw"
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}

function TopAnnouncement() {
  const { institute, phoneHref } = useSiteData();

  return (
    <div className="bg-amber-400 px-5 py-2 text-center text-sm font-bold text-slate-950">
      {institute.admissionStatus} - Limited seats available - Call{" "}
      <a href={phoneHref} className="underline underline-offset-4">
        {institute.phone}
      </a>
    </div>
  );
}

function Navbar() {
  const { institute, phoneHref, whatsappHref } = useSiteData();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-[1180px] items-center justify-between px-5 py-3">
        <a href="#home" className="flex min-w-0 items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-lg shadow-teal-900/20">
            <GraduationCap className="h-6 w-6" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-black text-slate-950 sm:text-lg">
              {institute.name}
            </span>
            <span className="hidden text-xs font-bold text-teal-700 sm:block">
              {institute.admissionStatus}
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-slate-600 transition hover:text-teal-700"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ButtonLink href={phoneHref} variant="secondary" className="py-2.5">
            <Phone className="h-4 w-4" />
            Call
          </ButtonLink>
          <ButtonLink href={whatsappHref} className="py-2.5">
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-800 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-xl lg:hidden">
          <div className="mx-auto grid max-w-[1180px] gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-bold text-slate-700 hover:bg-teal-50"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <ButtonLink href={phoneHref} variant="secondary">
                <Phone className="h-4 w-4" />
                Call
              </ButtonLink>
              <ButtonLink href={whatsappHref}>
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function EnquiryForm() {
  const { institute } = useSiteData();
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Demo form submitted. In real website, this will send enquiry to WhatsApp/Google Sheet."
    );
    event.currentTarget.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-white/80 bg-white p-5 shadow-2xl shadow-slate-900/12"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-teal-700">
            Quick Enquiry
          </p>
          <h3 className="mt-1 text-xl font-black text-slate-950">
            Request a callback
          </h3>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800">
          Free
        </span>
      </div>

      <div className="grid gap-3">
        <input
          required
          name="studentName"
          placeholder="Student Name"
          className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
        />
        <select
          required
          name="course"
          defaultValue=""
          className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-600 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
        >
          <option value="" disabled>
            Class / Course
          </option>
          {institute.courses.map((course) => (
            <option key={course.title}>{course.title}</option>
          ))}
        </select>
        <input
          required
          name="phone"
          type="tel"
          placeholder="Phone Number"
          className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
        />
        <button
          type="submit"
          className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-teal-700 px-5 text-sm font-black text-white shadow-lg shadow-teal-900/20 transition hover:bg-teal-800"
        >
          <Phone className="h-4 w-4" />
          Request Callback
        </button>
      </div>
      {message && (
        <p className="mt-3 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          {message}
        </p>
      )}
    </form>
  );
}

function Hero() {
  const { institute, phoneHref, whatsappHref } = useSiteData();
  const featureBadges = [
    { label: "Weekly Tests", icon: ClipboardCheck },
    { label: "Doubt Clearing", icon: NotebookPen },
    { label: "Parent Updates", icon: UserCheck },
    { label: "Result Focused", icon: Trophy },
  ];

  return (
    <Section
      id="home"
      className="overflow-hidden bg-[radial-gradient(circle_at_top_left,#ecfdf5,transparent_34%),linear-gradient(180deg,#fffdf7_0%,#f8fafc_100%)]"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <div className="mb-5 flex flex-wrap gap-2">
            <Pill>
              <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
              {institute.rating} Google Rating
            </Pill>
            <Pill>
              <Users className="h-4 w-4 text-teal-700" />
              {institute.reviews} Reviews
            </Pill>
            <Pill>
              <MapPin className="h-4 w-4 text-teal-700" />
              {institute.landmark}
            </Pill>
          </div>

          <p className="text-sm font-black uppercase tracking-[0.2em] text-teal-700">
            {institute.niche} in {institute.city}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {institute.name} - {institute.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            {institute.subheadline}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappHref} className="text-base">
              <MessageCircle className="h-5 w-5" />
              Enquire on WhatsApp
            </ButtonLink>
            <ButtonLink href="#courses" variant="secondary" className="text-base">
              <BookOpen className="h-5 w-5" />
              View Courses
            </ButtonLink>
            <ButtonLink href={phoneHref} variant="ghost" className="text-base">
              <Phone className="h-5 w-5" />
              Call Now
            </ButtonLink>
          </div>

          <div className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {featureBadges.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-teal-100 bg-white/80 p-3 text-sm font-bold text-slate-700 shadow-sm"
              >
                <Icon className="mb-2 h-5 w-5 text-teal-700" />
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-teal-100 shadow-2xl shadow-slate-900/15 sm:min-h-[430px]">
            <SmartImage
              src={institute.images.hero}
              alt="Students studying in a coaching classroom"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-5">
              <div className="rounded-3xl border border-white/20 bg-white/95 p-4 shadow-xl backdrop-blur">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-black text-slate-950">
                      {institute.admissionStatus}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {institute.niche} batches for focused local students.
                    </p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-slate-950">
                    <CalendarDays className="h-6 w-6" />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </div>
    </Section>
  );
}

function TrustStats() {
  const { institute } = useSiteData();
  const stats = [
    {
      label: `${institute.rating}/5 Rating`,
      detail: "Google business trust signal",
      icon: Star,
    },
    {
      label: `${institute.reviews} Google Reviews`,
      detail: "Strong local parent and student proof",
      icon: Users,
    },
    {
      label: "Regular Mock Tests",
      detail: "Practice-led preparation for better recall",
      icon: ClipboardCheck,
    },
    {
      label: "Personal Doubt Clearing",
      detail: "Support beyond classroom lectures",
      icon: UserCheck,
    },
  ];

  return (
    <Section className="bg-white">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, detail, icon: Icon }) => (
          <div
            key={label}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/8"
          >
            <Icon className="h-7 w-7 text-teal-700" />
            <h3 className="mt-4 text-xl font-black text-slate-950">{label}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{detail}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="mx-auto mb-9 max-w-3xl text-center">
      <p className="text-sm font-black uppercase tracking-[0.2em] text-teal-700">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600">{copy}</p>
    </div>
  );
}

function Courses() {
  const { institute, whatsappHref } = useSiteData();

  return (
    <Section id="courses" className="bg-slate-50">
      <SectionHeading
        eyebrow="Courses"
        title={`${institute.niche} options parents and students ask for most`}
        copy="Each card is powered by the institute data object, so changing this demo for another coaching centre stays quick."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {institute.courses.map((course, index) => (
          <article
            key={course.title}
            className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/8"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 group-hover:bg-teal-700 group-hover:text-white">
              {index % 3 === 0 ? (
                <GraduationCap className="h-6 w-6" />
              ) : index % 3 === 1 ? (
                <NotebookPen className="h-6 w-6" />
              ) : (
                <BookOpen className="h-6 w-6" />
              )}
            </div>
            <h3 className="mt-5 text-xl font-black text-slate-950">
              {course.title}
            </h3>
            <p className="mt-3 min-h-14 text-sm leading-6 text-slate-600">
              {course.description}
            </p>
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800">
                {course.target}
              </span>
              <a
                href={whatsappHref}
                className="text-sm font-black text-teal-700 hover:text-teal-900"
              >
                Ask Batch Timing
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function WhyChooseUs() {
  const { institute } = useSiteData();
  const benefits = [
    ["Concept-first teaching", "Core topics are explained before exam practice starts."],
    ["Regular tests and feedback", "Students get steady practice and review loops."],
    ["Small batch attention", "A local classroom format built for personal guidance."],
    ["Doubt-clearing support", "Questions can be addressed during class and support sessions."],
    ["Parent/student communication", "Progress updates can be shared when configured for the centre."],
    ["Exam-oriented notes", "Revision material and practice support for board preparation."],
  ];

  return (
    <Section className="bg-white">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] bg-teal-100 shadow-2xl shadow-slate-900/10">
          <SmartImage
            src={institute.images.classroom}
            alt="Teacher explaining concepts in a classroom"
          />
          <div className="absolute left-5 right-5 top-5 rounded-3xl border border-white/30 bg-white/90 p-4 shadow-xl backdrop-blur">
            <p className="text-sm font-black text-slate-950">
              Local coaching-centre trust
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Built for Google Maps visitors, parents, and walk-in enquiries.
            </p>
          </div>
        </div>
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-teal-700">
            Why Choose Us
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            A serious study environment in {institute.area}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            The section is written to feel believable and useful without inventing fake claims, marks, awards, or guarantees.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {benefits.map(([title, copy]) => (
              <div key={title} className="flex gap-3 rounded-2xl bg-slate-50 p-4">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                <div>
                  <h3 className="font-black text-slate-950">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function BatchSchedule() {
  const { institute, whatsappHref } = useSiteData();
  const batches = [
    {
      name: "Morning Batch",
      time: "7:00 AM - 9:00 AM",
      bestFor: "School students before classes",
      seats: "Limited seats",
    },
    {
      name: "Afternoon Batch",
      time: "3:30 PM - 5:00 PM",
      bestFor: "Focused subject practice",
      seats: "Open for enquiry",
    },
    {
      name: "Evening Batch",
      time: "5:30 PM - 7:30 PM",
      bestFor: `Regular ${institute.niche} students`,
      seats: "Filling fast",
    },
    {
      name: "Weekend Test Batch",
      time: "Sunday practice slots",
      bestFor: "Mock tests and revision",
      seats: "Check availability",
    },
  ];

  return (
    <Section id="batches" className="bg-teal-950 text-white">
      <SectionHeading
        eyebrow="Batch Schedule"
        title="Choose a timing that fits school and study routine"
        copy="Exact availability and fee details can be confirmed directly with the institute."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {batches.map((batch) => (
          <article
            key={batch.name}
            className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-xl shadow-black/10 backdrop-blur"
          >
            <Clock className="h-7 w-7 text-amber-300" />
            <h3 className="mt-5 text-xl font-black">{batch.name}</h3>
            <p className="mt-3 font-bold text-amber-100">{batch.time}</p>
            <p className="mt-3 text-sm leading-6 text-teal-50/80">{batch.bestFor}</p>
            <p className="mt-4 rounded-full bg-white/10 px-3 py-1 text-xs font-black text-white">
              {batch.seats}
            </p>
            <p className="mt-4 text-xs font-semibold text-teal-50/70">
              Fees details available on enquiry.
            </p>
            <ButtonLink href={whatsappHref} variant="secondary" className="mt-5 w-full">
              Check Seat Availability
            </ButtonLink>
          </article>
        ))}
      </div>
    </Section>
  );
}

function ResultsAndSuccess() {
  const cards = [
    ["Recent Student Improvements", "Track progress through tests, revision, and regular practice."],
    ["Board Exam Focus", "Answer-writing and concept clarity can be highlighted here."],
    ["Mock Test Performance", "Update this section with real institute data when available."],
    ["Regular Practice", "Showcase authentic classroom routines without fake guarantees."],
  ];
  const testimonials = [
    "The teachers explain concepts clearly.",
    "Regular tests helped me improve.",
    "Doubt clearing sessions are very useful.",
  ];

  return (
    <Section id="results" className="bg-slate-50">
      <SectionHeading
        eyebrow="Student Success"
        title="A demo-safe results section that still builds confidence"
        copy="Result section can be updated with real student achievements, photos, and testimonials."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {cards.map(([title, copy]) => (
          <div key={title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <Trophy className="h-7 w-7 text-teal-700" />
            <h3 className="mt-4 font-black text-slate-950">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {testimonials.map((quote) => (
          <blockquote
            key={quote}
            className="rounded-3xl border border-amber-100 bg-amber-50 p-5 text-slate-700"
          >
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-700">
              Demo testimonial
            </p>
            <p className="mt-3 text-lg font-bold leading-8">&quot;{quote}&quot;</p>
          </blockquote>
        ))}
      </div>
    </Section>
  );
}

function Faculty() {
  const faculty = [
    ["Senior Subject Faculty", "Core subject guidance", "Concept clarity, exam preparation, and regular practice."],
    ["Practice & Revision Faculty", "Tests, notes, and revision", "Theory understanding, exercises, and mock-test support."],
    ["Foundation Faculty", "Foundation basics", "Early foundation support and subject orientation."],
  ];

  return (
    <Section className="bg-white">
      <SectionHeading
        eyebrow="Faculty"
        title="Faculty cards ready for real teacher details"
        copy="No fake names or inflated claims: these placeholders are intentionally safe for a demo presentation."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {faculty.map(([role, subject, focus]) => (
          <article key={role} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <UserCheck className="h-7 w-7" />
            </div>
            <h3 className="mt-5 text-xl font-black text-slate-950">{role}</h3>
            <p className="mt-2 font-bold text-teal-700">{subject}</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">{focus}</p>
            <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
              Experience details can be added.
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}

function LocationSection() {
  const { institute, phoneHref } = useSiteData();

  return (
    <Section id="contact" className="bg-slate-50">
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-teal-700">
            Location
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Visit {institute.name} at {institute.area}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            {institute.address}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={institute.mapUrl}>
              <MapPin className="h-5 w-5" />
              Open in Google Maps
            </ButtonLink>
            <ButtonLink href={phoneHref} variant="secondary">
              <Phone className="h-5 w-5" />
              Call for Direction
            </ButtonLink>
          </div>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/8">
          <div className="relative min-h-[340px] bg-teal-50">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,118,110,.12)_1px,transparent_1px),linear-gradient(0deg,rgba(15,118,110,.12)_1px,transparent_1px)] bg-[size:34px_34px]" />
            <div className="absolute inset-6 flex flex-col justify-between rounded-3xl border border-teal-200 bg-white/90 p-6 shadow-xl backdrop-blur">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-700 text-white">
                  <Building2 className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-2xl font-black text-slate-950">
                  {institute.landmark}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {institute.address}
                </p>
              </div>
              <a
                href={institute.mapUrl}
                className="inline-flex items-center gap-2 text-sm font-black text-teal-700"
              >
                Get exact directions <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function FAQAccordion() {
  const { institute } = useSiteData();
  const [openIndex, setOpenIndex] = useState(0);
  const faqs = [
    ["How can I take admission?", "You can call the institute, send a WhatsApp enquiry, or request a callback from this page."],
    ["Are demo classes available?", "Please contact the institute to confirm current demo class availability for your course."],
    ["What courses are available?", `${institute.name} currently highlights ${institute.courses.map((course) => course.title).join(", ")}.`],
    ["Do you provide doubt clearing?", "Yes, the demo page highlights doubt-clearing support as part of regular classroom guidance."],
    ["How can I contact the institute?", `Call ${institute.phone} or use the WhatsApp buttons on this page.`],
    ["Where is the institute located?", institute.address],
  ];

  return (
    <Section className="bg-white">
      <SectionHeading
        eyebrow="FAQ"
        title="Questions parents and students usually ask"
        copy="Short, local answers help visitors take the next step without reading a long brochure."
      />
      <div className="mx-auto max-w-3xl divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {faqs.map(([question, answer], index) => {
          const active = openIndex === index;
          return (
            <div key={question}>
              <button
                type="button"
                onClick={() => setOpenIndex(active ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-black text-slate-950"
                aria-expanded={active}
              >
                {question}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-teal-700 transition ${
                    active ? "rotate-180" : ""
                  }`}
                />
              </button>
              {active && (
                <p className="px-5 pb-5 text-sm leading-7 text-slate-600">{answer}</p>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function FinalCTA() {
  const { institute, phoneHref, whatsappHref } = useSiteData();

  return (
    <Section className="bg-[linear-gradient(135deg,#0f766e_0%,#064e3b_100%)] text-white">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-amber-300">
          Admissions Support
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
          Want to know the right batch for your course?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-teal-50/85">
          Talk to {institute.name} and confirm course availability, timings, and
          admission steps.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={whatsappHref} variant="secondary">
            <MessageCircle className="h-5 w-5" />
            WhatsApp Now
          </ButtonLink>
          <ButtonLink href={phoneHref} variant="secondary">
            <Phone className="h-5 w-5" />
            Call Institute
          </ButtonLink>
          <ButtonLink href="#home" variant="secondary">
            <ClipboardCheck className="h-5 w-5" />
            Request Callback
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  const { institute, phoneHref } = useSiteData();

  return (
    <footer className="bg-slate-950 px-5 pb-28 pt-12 text-white sm:pb-12">
      <div className="mx-auto grid max-w-[1180px] gap-8 md:grid-cols-[1.3fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600">
              <GraduationCap className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-black">{institute.name}</h3>
              <p className="text-sm text-slate-400">{institute.niche}</p>
            </div>
          </div>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
            {institute.address}
          </p>
          <a href={phoneHref} className="mt-4 inline-flex font-bold text-amber-300">
            {institute.phone}
          </a>
        </div>
        <div>
          <h4 className="font-black">Courses</h4>
          <div className="mt-4 grid gap-2 text-sm text-slate-400">
            {institute.courses.slice(0, 5).map((course) => (
              <a key={course.title} href="#courses" className="hover:text-white">
                {course.title}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-black">Quick Links</h4>
          <div className="mt-4 grid gap-2 text-sm text-slate-400">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-[1180px] flex-col gap-2 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright 2026 {institute.name}. All rights reserved.</p>
        <p>Website demo created for presentation purpose.</p>
      </div>
    </footer>
  );
}

function StickyMobileCTA() {
  const { phoneHref, whatsappHref } = useSiteData();

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white p-3 shadow-2xl sm:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={phoneHref}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white text-sm font-black text-slate-950"
        >
          <Phone className="h-4 w-4" />
          Call
        </a>
        <a
          href={whatsappHref}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-teal-700 text-sm font-black text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export default function CoachingWebsite({ institute }: { institute: Institute }) {
  return (
    <InstituteContext.Provider value={institute}>
      <main className="min-h-screen overflow-x-hidden bg-[#FFFDF7] text-slate-900">
        <TopAnnouncement />
        <Navbar />
        <Hero />
        <TrustStats />
        <Courses />
        <WhyChooseUs />
        <BatchSchedule />
        <ResultsAndSuccess />
        <Faculty />
        <LocationSection />
        <FAQAccordion />
        <FinalCTA />
        <Footer />
        <StickyMobileCTA />
      </main>
    </InstituteContext.Provider>
  );
}
