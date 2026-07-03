import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";

const services: Record<
  string,
  {
    title: string;
    headline: string;
    description: string;
    benefits: { title: string; desc: string }[];
    howItWorks: { step: string; title: string; desc: string }[];
    useCases: string[];
    industries: string[];
  }
> = {
  "virtual-assistance": {
    title: "Virtual Assistance & Administrative Support",
    headline: "Focus on growing your business. We'll handle the rest.",
    description:
      "Our dedicated virtual assistants become an extension of your team, handling administrative tasks, managing communications, and keeping your operations running smoothly — so you can focus on what matters most.",
    benefits: [
      {
        title: "Reduce overhead costs",
        desc: "Get full-time support at a fraction of the cost of hiring locally. No benefits, no office space, no equipment costs.",
      },
      {
        title: "Reclaim your time",
        desc: "Stop spending hours on emails, scheduling, and data entry. Your VA handles the routine work while you focus on growth.",
      },
      {
        title: "Scale on demand",
        desc: "Need more help during busy seasons? Scale your support up or down without the complexity of hiring and firing.",
      },
      {
        title: "Professional reliability",
        desc: "Trained professionals who understand your business, follow your processes, and deliver consistent results.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Discovery call",
        desc: "We learn about your business, workflows, and what's taking up most of your time.",
      },
      {
        step: "02",
        title: "VA matching",
        desc: "We assign a virtual assistant with skills and experience matched to your specific needs.",
      },
      {
        step: "03",
        title: "Onboarding & training",
        desc: "Your VA learns your tools, processes, and preferences. We handle all the setup.",
      },
      {
        step: "04",
        title: "Ongoing support",
        desc: "Regular check-ins, performance reviews, and adjustments to ensure you're getting maximum value.",
      },
    ],
    useCases: [
      "Email and inbox management",
      "Calendar and appointment scheduling",
      "Data entry and database management",
      "Research and report compilation",
      "Travel planning and coordination",
      "Document preparation and formatting",
      "CRM updates and maintenance",
      "Social media management",
    ],
    industries: [
      "E-commerce",
      "Real Estate",
      "Consulting",
      "Healthcare",
      "Legal",
      "Finance",
    ],
  },
  dispatch: {
    title: "Vehicle Dispatching & Logistics Coordination",
    headline: "Keep your fleet moving. Keep your customers happy.",
    description:
      "Our expert dispatchers coordinate your vehicles, optimize routes, and manage real-time communications — ensuring on-time deliveries and efficient operations around the clock.",
    benefits: [
      {
        title: "24/7 dispatch coverage",
        desc: "Round-the-clock dispatching so your fleet never stops moving, even during nights and weekends.",
      },
      {
        title: "Route optimization",
        desc: "Intelligent routing that reduces fuel costs, minimizes delays, and maximizes daily deliveries.",
      },
      {
        title: "Real-time tracking",
        desc: "Live visibility into your fleet with instant updates on delays, completions, and ETAs.",
      },
      {
        title: "Driver coordination",
        desc: "Clear communication with drivers, handling updates, changes, and issues as they arise.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "System integration",
        desc: "We connect with your existing dispatch software, GPS tracking, and communication tools.",
      },
      {
        step: "02",
        title: "Process documentation",
        desc: "We map your routes, service areas, priorities, and standard operating procedures.",
      },
      {
        step: "03",
        title: "Team training",
        desc: "Our dispatchers learn your specific requirements, customer expectations, and protocols.",
      },
      {
        step: "04",
        title: "Live operations",
        desc: "We take over dispatch operations with continuous monitoring and optimization.",
      },
    ],
    useCases: [
      "Delivery fleet coordination",
      "Service technician dispatching",
      "Driver communication and updates",
      "Route planning and optimization",
      "Customer ETA notifications",
      "Emergency and priority dispatch",
      "Load planning and scheduling",
      "Performance tracking and reporting",
    ],
    industries: [
      "Logistics",
      "Transportation",
      "HVAC Services",
      "Plumbing",
      "Moving Companies",
      "Towing",
    ],
  },
  "customer-support": {
    title: "E-commerce & Customer Support",
    headline: "Every customer interaction, handled perfectly.",
    description:
      "Professional customer support that represents your brand at every touchpoint. From order inquiries to returns processing, we deliver the experience your customers expect.",
    benefits: [
      {
        title: "Multi-channel coverage",
        desc: "Phone, email, chat, and social media support — all handled by trained professionals who know your brand.",
      },
      {
        title: "Faster response times",
        desc: "Reduce wait times and improve satisfaction with dedicated support that scales with your volume.",
      },
      {
        title: "Brand consistency",
        desc: "Our team learns your voice, tone, and values to deliver responses that feel authentically you.",
      },
      {
        title: "24/7 availability",
        desc: "Never miss a customer inquiry. Extended hours support that matches your customers' schedules.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Brand immersion",
        desc: "We study your brand, products, policies, and common customer scenarios.",
      },
      {
        step: "02",
        title: "Knowledge base setup",
        desc: "We build comprehensive response guides and escalation procedures.",
      },
      {
        step: "03",
        title: "Channel integration",
        desc: "We connect with your helpdesk, CRM, and communication platforms.",
      },
      {
        step: "04",
        title: "Quality assurance",
        desc: "Regular monitoring, feedback loops, and continuous improvement.",
      },
    ],
    useCases: [
      "Order status inquiries",
      "Returns and refund processing",
      "Product questions and recommendations",
      "Shipping and delivery updates",
      "Account management support",
      "Complaint resolution",
      "Live chat support",
      "Review management",
    ],
    industries: [
      "E-commerce",
      "Retail",
      "SaaS",
      "Subscription Services",
      "Consumer Goods",
      "Marketplaces",
    ],
  },
  scheduling: {
    title: "Appointment Scheduling & Calendar Management",
    headline: "A full calendar. Zero scheduling headaches.",
    description:
      "Seamless appointment booking that keeps your schedule optimized and your calendar full. Automated reminders, follow-ups, and no-show recovery built in.",
    benefits: [
      {
        title: "Maximize bookings",
        desc: "Never miss a potential appointment. We capture every lead and convert them into booked time slots.",
      },
      {
        title: "Reduce no-shows",
        desc: "Automated reminders and confirmation calls that dramatically cut no-show rates.",
      },
      {
        title: "Optimize your schedule",
        desc: "Strategic booking that minimizes gaps and maximizes your productive time.",
      },
      {
        title: "Professional follow-up",
        desc: "Consistent follow-up sequences for cancellations, reschedules, and new lead nurturing.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Calendar audit",
        desc: "We analyze your current scheduling process and identify optimization opportunities.",
      },
      {
        step: "02",
        title: "System setup",
        desc: "We configure your booking system, availability rules, and notification preferences.",
      },
      {
        step: "03",
        title: "Process automation",
        desc: "We implement reminder sequences, confirmation workflows, and follow-up automations.",
      },
      {
        step: "04",
        title: "Ongoing management",
        desc: "Active calendar management with real-time adjustments and proactive rebooking.",
      },
    ],
    useCases: [
      "Client consultation bookings",
      "Service appointment scheduling",
      "Meeting coordination",
      "Calendar optimization",
      "Reminder and confirmation calls",
      "Reschedule management",
      "No-show follow-up",
      "Waitlist management",
    ],
    industries: [
      "Healthcare",
      "Consulting",
      "Legal Services",
      "Home Services",
      "Beauty & Wellness",
      "Professional Services",
    ],
  },
  crm: {
    title: "CRM & Inbox Management",
    headline: "Clean data. Clear pipelines. Closed deals.",
    description:
      "Keep your customer data organized, your pipeline visible, and your team focused on selling — not on data entry and CRM housekeeping.",
    benefits: [
      {
        title: "Data hygiene",
        desc: "Clean, accurate, and up-to-date customer records. No more duplicates or outdated information.",
      },
      {
        title: "Pipeline visibility",
        desc: "Always know where every deal stands with properly staged opportunities and accurate forecasts.",
      },
      {
        title: "Team productivity",
        desc: "Free your sales team from admin work so they can focus on what they do best — selling.",
      },
      {
        title: "Integration management",
        desc: "Keep your CRM connected and synced with all your other business tools.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "CRM assessment",
        desc: "We audit your current setup, data quality, and process gaps.",
      },
      {
        step: "02",
        title: "Data cleanup",
        desc: "We deduplicate, verify, and organize your existing customer data.",
      },
      {
        step: "03",
        title: "Process implementation",
        desc: "We establish clear workflows for data entry, updates, and maintenance.",
      },
      {
        step: "04",
        title: "Ongoing management",
        desc: "Regular maintenance, reporting, and optimization of your CRM system.",
      },
    ],
    useCases: [
      "Contact data management",
      "Lead entry and qualification",
      "Pipeline stage updates",
      "Activity logging",
      "Email campaign management",
      "Report generation",
      "Integration maintenance",
      "Custom field management",
    ],
    industries: [
      "Sales Teams",
      "Real Estate",
      "Financial Services",
      "B2B Services",
      "Insurance",
      "Recruiting",
    ],
  },
  "ai-automation": {
    title: "AI Automation & Workflow Optimization",
    headline: "Work smarter. Automate everything else.",
    description:
      "Custom AI solutions that eliminate repetitive tasks, streamline workflows, and give your team superhuman capabilities — without the complexity of building it yourself.",
    benefits: [
      {
        title: "Eliminate repetitive work",
        desc: "AI-powered automation that handles routine tasks so your team can focus on high-value work.",
      },
      {
        title: "24/7 intelligent responses",
        desc: "AI chatbots and assistants that handle customer inquiries around the clock with human-like accuracy.",
      },
      {
        title: "Process optimization",
        desc: "Identify bottlenecks, predict issues, and optimize workflows with intelligent analysis.",
      },
      {
        title: "Seamless integration",
        desc: "Connect all your tools and automate data flow between systems without manual intervention.",
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Workflow audit",
        desc: "We map your current processes and identify automation opportunities.",
      },
      {
        step: "02",
        title: "Solution design",
        desc: "We architect custom AI solutions tailored to your specific needs and tools.",
      },
      {
        step: "03",
        title: "Implementation",
        desc: "We build, test, and deploy your automation with minimal disruption to operations.",
      },
      {
        step: "04",
        title: "Optimization",
        desc: "Continuous monitoring, learning, and improvement of your AI systems.",
      },
    ],
    useCases: [
      "Customer service chatbots",
      "Email response automation",
      "Document processing",
      "Data extraction and entry",
      "Workflow automation",
      "Intelligent routing",
      "Predictive analytics",
      "Integration automation",
    ],
    industries: [
      "E-commerce",
      "SaaS",
      "Financial Services",
      "Healthcare",
      "Legal",
      "Manufacturing",
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services[slug];
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} — Indigo Tech Solutions`,
    description: service.description,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services[slug];

  if (!service) {
    notFound();
  }

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f8fafc] px-5 pb-20 pt-36 md:pt-44">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(79,70,229,0.08),transparent)]"
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <Link
              href="/services"
              className="mb-6 inline-flex items-center gap-2 text-[13px] text-slate-500 transition-colors hover:text-indigo-600"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M19 12H5m0 0 6 6m-6-6 6-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              All services
            </Link>
            <h1 className="font-sans text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
              {service.headline}
            </h1>
            <p className="mt-6 text-[17px] leading-relaxed text-slate-600 md:text-lg">
              {service.description}
            </p>
            <div className="mt-8">
              <MagneticButton href="/contact">
                Get started
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M5 12h14m0 0-6-6m6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-white relative mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <p className="text-[12px] uppercase tracking-[0.3em] text-indigo-600">
            Why choose us
          </p>
          <h2 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Key benefits
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {service.benefits.map((benefit, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className="card-light rounded-xl p-6 md:p-8">
                <h3 className="font-sans text-xl font-semibold tracking-tight text-slate-900">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                  {benefit.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="section-accent relative py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-[12px] uppercase tracking-[0.3em] text-indigo-600">
              Process
            </p>
            <h2 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              How it works
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {service.howItWorks.map((step, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="card-light rounded-xl p-6">
                  <span className="font-sans text-3xl font-semibold text-indigo-200">
                    {step.step}
                  </span>
                  <h3 className="mt-3 font-sans text-lg font-semibold tracking-tight text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="section-light relative mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <p className="text-[12px] uppercase tracking-[0.3em] text-indigo-600">
                What we handle
              </p>
              <h2 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Common use cases
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {service.useCases.map((useCase, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-[15px] text-slate-700"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-indigo-100">
                      <svg
                        className="h-3 w-3 text-indigo-600"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="m5 13 4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    {useCase}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div>
            <Reveal delay={0.15}>
              <p className="text-[12px] uppercase tracking-[0.3em] text-indigo-600">
                Best for
              </p>
              <h2 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
                Industries we serve
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                {service.industries.map((industry, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-[14px] font-medium text-slate-600 shadow-sm"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark relative py-20">
        <Reveal>
          <div className="relative mx-auto max-w-4xl px-5 text-center">
            <h2 className="font-sans text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Ready to get started?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-indigo-100/80">
              Book a free consultation to discuss how we can help with your{" "}
              {service.title.toLowerCase()}.
            </p>
            <div className="mt-8">
              <MagneticButton href="/contact">
                Book a Free Consultation
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M5 12h14m0 0-6-6m6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
