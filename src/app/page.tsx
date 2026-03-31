import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  DumbbellIcon,
  ChartIcon,
  VideoIcon,
  CalendarIcon,
  MessageIcon,
  CreditCardIcon,
  CheckIcon,
  ChevronDownIcon,
} from "@/components/icons/Icons";

// ─── Feature cards data ───────────────────────────────────────────────────────

const features = [
  {
    icon: DumbbellIcon,
    title: "Training Plans",
    description: "Personalized workout plans created by expert trainers",
  },
  {
    icon: ChartIcon,
    title: "Progress Tracking",
    description: "Monitor weight, body fat, and muscle mass over time",
  },
  {
    icon: VideoIcon,
    title: "Video Content",
    description: "Access tutorial videos and exercise guides",
  },
  {
    icon: CalendarIcon,
    title: "Calendar",
    description: "Schedule and manage your training sessions",
  },
  {
    icon: MessageIcon,
    title: "Communication",
    description: "Direct messaging between clients and trainers",
  },
  {
    icon: CreditCardIcon,
    title: "Payment Management",
    description: "Track payments and membership status",
  },
];

// ─── Stats data ───────────────────────────────────────────────────────────────

const stats = [
  { value: "500+", label: "Members" },
  { value: "20+", label: "Trainers" },
  { value: "50+", label: "Classes/Week" },
  { value: "98%", label: "Satisfaction" },
];

// ─── About bullet points ──────────────────────────────────────────────────────

const aboutPoints = [
  "Personalized Training Plans",
  "Real-time Progress Tracking",
  "Expert Personal Trainers",
  "Modern Facilities",
];

// ─── Pricing plans ────────────────────────────────────────────────────────────

const pricingPlans = [
  {
    name: "Basic",
    price: "€24.99",
    highlighted: false,
    features: [
      "Gym Access",
      "Group Classes",
      "Basic Progress Tracking",
    ],
  },
  {
    name: "Standard",
    price: "€39.99",
    highlighted: true,
    features: [
      "Everything in Basic",
      "Personal Training (2x/month)",
      "Full Progress Tracking",
      "Video Content Access",
    ],
  },
  {
    name: "Premium",
    price: "€59.99",
    highlighted: false,
    features: [
      "Everything in Standard",
      "Unlimited PT Sessions",
      "Priority Booking",
      "Nutrition Planning",
      "Direct Messaging",
    ],
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <Header />

      <main className="font-poppins">
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
          {/* Background image */}
          <Image
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&h=1080&fit=crop"
            alt="Modern gym interior"
            fill
            style={{ objectFit: "cover" }}
            priority
            quality={85}
          />

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-hero opacity-90" />

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="gradient-text">Transform</span> Your Body,
              <br />
              <span className="gradient-text">Transform</span> Your Life
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300 sm:text-xl">
              The complete gym management platform for clients and trainers.
              Track progress, plan workouts, and achieve your fitness goals.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/client" className="btn-primary px-8 py-4 text-base">
                Get Started
              </Link>
              <Link
                href="/staff"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:bg-white hover:text-primary-900"
              >
                Staff Portal
              </Link>
            </div>
          </div>

          {/* Scroll-down indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDownIcon className="h-8 w-8 text-white/70" />
          </div>
        </section>

        {/* ── Features ─────────────────────────────────────────────────────── */}
        <section id="features" className="bg-gray-50 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-14 text-center">
              <h2 className="section-title">
                Everything You Need to{" "}
                <span className="gradient-text">Succeed</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-gray-500">
                From personalised plans to real-time progress, FitPro gives
                every member and trainer the tools they need.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="group rounded-xl bg-white p-8 shadow hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-primary text-white shadow-md">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-primary-900">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-500">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Stats ────────────────────────────────────────────────────────── */}
        <section className="bg-primary-900 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
              {stats.map(({ value, label }) => (
                <div key={label} className="text-center">
                  <p className="text-4xl font-extrabold gradient-text sm:text-5xl">
                    {value}
                  </p>
                  <p className="mt-2 text-sm font-medium uppercase tracking-widest text-gray-400">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── About ────────────────────────────────────────────────────────── */}
        <section id="about" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-2">
              {/* Image */}
              <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-xl sm:h-96 lg:h-[480px]">
                <Image
                  src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&h=600&fit=crop"
                  alt="Personal training session"
                  fill
                  style={{ objectFit: "cover" }}
                  quality={85}
                />
              </div>

              {/* Text */}
              <div>
                <h2 className="section-title">
                  About <span className="gradient-text">FitPro</span>
                </h2>
                <p className="mt-5 text-gray-500 leading-relaxed">
                  FitPro was built by fitness enthusiasts who understand the
                  daily challenges faced by gym owners, trainers, and members.
                  Our all-in-one platform brings everyone together — making it
                  easier than ever to deliver exceptional fitness experiences.
                </p>
                <p className="mt-4 text-gray-500 leading-relaxed">
                  Whether you&apos;re a first-time gym-goer or a seasoned
                  athlete, FitPro adapts to your goals and helps you stay on
                  track every step of the way.
                </p>

                <ul className="mt-8 space-y-3">
                  {aboutPoints.map((point) => (
                    <li key={point} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gradient-primary text-white">
                        <CheckIcon className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-medium text-primary-900">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Pricing ──────────────────────────────────────────────────────── */}
        <section id="pricing" className="bg-gray-50 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-14 text-center">
              <h2 className="section-title">
                Simple, Transparent{" "}
                <span className="gradient-text">Pricing</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-gray-500">
                Choose the plan that fits your goals. Upgrade or downgrade at
                any time — no lock-in contracts.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {pricingPlans.map(({ name, price, highlighted, features: planFeatures }) => (
                <div
                  key={name}
                  className={`relative flex flex-col rounded-2xl bg-white p-8 shadow transition-shadow duration-300 hover:shadow-xl ${
                    highlighted
                      ? "ring-2 ring-primary-500 shadow-lg"
                      : ""
                  }`}
                >
                  {/* Most Popular badge */}
                  {highlighted && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-primary px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow">
                      Most Popular
                    </span>
                  )}

                  <h3 className="text-xl font-bold text-primary-900">{name}</h3>
                  <div className="mt-4 flex items-end gap-1">
                    <span className="text-4xl font-extrabold text-primary-900">
                      {price}
                    </span>
                    <span className="mb-1 text-sm text-gray-400">/mo</span>
                  </div>

                  <ul className="mt-8 flex-1 space-y-3">
                    {planFeatures.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gradient-primary text-white">
                          <CheckIcon className="h-3 w-3" />
                        </span>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Link
                      href="/client"
                      className={`block w-full rounded-lg py-3 text-center text-sm font-semibold transition-all duration-300 ${
                        highlighted
                          ? "bg-gradient-primary text-white shadow hover:opacity-90"
                          : "border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white"
                      }`}
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <section className="bg-gradient-cta py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
              Ready to Start Your Fitness Journey?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
              Join thousands of members already transforming their lives with
              FitPro. No commitments — cancel any time.
            </p>
            <div className="mt-10">
              <Link
                href="/client"
                className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-bold text-primary-700 shadow-lg transition-all duration-300 hover:bg-gray-100 hover:shadow-xl"
              >
                Join FitPro today
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
