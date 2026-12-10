"use client";

import { useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  Gem,
  Flame,
  Sun,
  ShieldCheck,
  Heart,
  GraduationCap,
  Compass,
  Globe,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Award,
  Star,
} from "lucide-react";

const whyChooseItems = [
  "Spiritually Energized Products Personally Energized by Guru Matha",
  "Authentic Spiritual Healing Services",
  "Ethically Sourced Healing Crystals",
  "Online & Offline Reiki Training",
  "24+ Certified Spiritual Courses",
  "Tamil & English Learning",
  "Personalized Spiritual Guidance",
  "Beginner-Friendly Programs",
  "Sacred Healing Traditions",
  "Learning opportunities for students across India & worldwide",
];

const energizingSteps = [
  {
    step: "01",
    title: "Spiritual Cleansing",
    text: "Products are spiritually cleansed as part of the traditional preparation process to help remove unwanted energies.",
    icon: Sparkles,
  },
  {
    step: "02",
    title: "Sacred Rituals",
    text: "Traditional rituals are performed with positive intentions.",
    icon: Flame,
  },
  {
    step: "03",
    title: "Healing Vibrations",
    text: "Healing vibrations are infused through established spiritual practices.",
    icon: Sun,
  },
  {
    step: "04",
    title: "Divine Blessings",
    text: "Prayers and blessings are offered with intentions of protection, healing, peace, and abundance.",
    icon: ShieldCheck,
  },
  {
    step: "05",
    title: "Guru Matha's Blessings",
    text: "Each product is personally energized and blessed by Guru Matha before being carefully packed and shipped.",
    icon: Star,
    fullWidth: true,
  },
];

const healingServices = [
  "Reiki Healing",
  "Spiritual Counseling",
  "Akashic Records Reading",
  "Chakra Healing",
  "Crystal Healing",
  "Energy Healing",
  "Aura Cleansing",
  "Meditation Guidance",
  "Divine Guidance",
  "Numerology Consultation",
  "Angelic Healing",
  "Quantum Healing",
  "Shamanic Healing",
];

const certifiedCourses = [
  "Reiki Level 1",
  "Reiki Levels 2, 3 & 4",
  "Lama Fera Healing",
  "Amadeus Healing",
  "Akashic Records",
  "Crystal Healing",
  "Chakra Healing",
  "Angel Reiki",
  "Shamballa Reiki",
  "Kwan Yin Healing",
  "Green Tara Healing",
  "Quantum Healing",
  "Pendulum Dowsing",
  "Basic Numerology",
  "Sujok Therapy",
  "Shamanism",
  "Thanthrigam (Tantra)",
  "Ho'oponopono",
  "Angel & Archangel",
  "Switch Words & Angel Codes",
  "Goddess Fortuna",
  "Humkara with Haleem",
  "Pancha Pakshi",
  "Egyptian Cartouche",
];

const practiceAreas = [
  "Reiki Healing",
  "Crystal Healing",
  "Chakra Healing",
  "Energy Healing",
  "Meditation",
  "Akashic Records",
  "Spiritual Counseling",
  "Divine Guidance",
  "Aura Cleansing",
  "Angel Healing",
  "Quantum Healing",
  "Numerology",
  "Pendulum Dowsing",
  "Shamanic Healing",
  "Holistic Wellness",
  "Spiritual Protection",
  "Emotional Healing",
  "Conscious Living",
];

const commitmentItems = [
  "Genuine Spiritual Knowledge",
  "Authentic Healing Practices",
  "Ethically Sourced Products",
  "Spiritually Energized Healing Crystals",
  "Compassionate Guidance",
  "Practical Learning",
  "Personalized Support",
  "Continuous Student Assistance",
];

export default function BrandStorySection() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#a5291b]/15 bg-gradient-to-b from-[#fffaf9] via-white to-[#fff8f7] p-6 shadow-md md:p-10">
      {/* Subtle decorative glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#a5291b]/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-64 w-64 rounded-full bg-[#c98a3b]/10 blur-3xl" />

      <div
        className={`relative overflow-hidden transition-all duration-700 ease-in-out ${
          showMore ? "max-h-[12000px]" : "max-h-[420px]"
        }`}
      >
        {/* Section 1: Why Choose Omsritara */}
        <div className="mb-12">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#a5291b]/20 bg-[#fff3f1] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#a5291b]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Sacred Wisdom &amp; Holistic Healing</span>
          </div>

          <h2 className="mb-4 text-2xl font-bold leading-snug text-[#a5291b] md:text-3xl">
            Why Choose Omsritara for Healing &amp; Spiritual Guidance?
          </h2>

          <p className="mb-6 leading-8 text-gray-700">
            Choosing a spiritual guide and authentic products matters. Omsritara brings traditional wisdom, practical learning, and thoughtfully prepared spiritual resources together for beginners and experienced spiritual seekers.
          </p>

          <div className="mb-6 rounded-2xl border border-[#a5291b]/15 bg-white p-5 shadow-sm md:p-6">
            <p className="mb-4 flex items-center gap-2 text-lg font-semibold text-[#a5291b]">
              <Award className="h-5 w-5 shrink-0" />
              <span>Why Spiritual Seekers Choose Us</span>
            </p>

            <ul className="grid gap-3 md:grid-cols-2">
              {whyChooseItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-[#a5291b]/10 bg-[#fffaf9] p-3.5 text-sm font-medium text-gray-800 transition hover:border-[#a5291b]/30 hover:bg-[#fff3f1]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#a5291b]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 rounded-2xl border-l-4 border-[#a5291b] bg-[#fff5f3] p-5 text-gray-700">
            <p className="leading-8">
              Whether you seek emotional balance, spiritual protection, abundance, confidence, meditation support, or personal transformation, explore options suited to your individual spiritual needs.
            </p>
            <p className="leading-8">
              Our collection and learning formats help you explore practices at a pace and in a language that feels right for you.
            </p>
            <p className="font-medium leading-8 text-[#a5291b]">
              Connect with Omsritara to find a healing service, course, or spiritual product for your journey.
            </p>
          </div>
        </div>

        {/* Section 2: Our Brand Story */}
        <div className="rounded-3xl border border-[#a5291b]/15 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#a5291b]/10 text-[#a5291b]">
              <BookOpen className="h-5 w-5" />
            </span>
            <h2 className="text-2xl font-bold text-[#a5291b] md:text-3xl">
              Our Brand Story Reiki and Spiritual
            </h2>
          </div>

          <div className="space-y-4 leading-8 text-gray-700">
            <p>
              Omsritara was established with a vision to make authentic spiritual healing, traditional wisdom, and meaningful spiritual practices accessible to everyone. Guided by Guru Matha, our journey is rooted in authenticity, compassion, and a commitment to holistic well-being.
            </p>

            <div className="my-5 rounded-2xl border border-[#c98a3b]/30 bg-gradient-to-r from-[#fff8f0] via-[#fffaf7] to-white p-5">
              <p className="text-gray-800">
                Our spiritual foundation draws inspiration from the divine energies of{" "}
                <span className="font-semibold text-[#a5291b]">
                  Green Tara, Kwan Yin, Isis, and Goddess Fortuna
                </span>
                . Their sacred traditions represent wisdom, compassion, abundance, and spiritual awareness, shaping the values and approach we share with spiritual seekers.
              </p>
            </div>

            <p>
              Over time, Omsritara has grown into a welcoming destination for individuals interested in authentic healing products, spiritual education, practical healing techniques, and personal guidance. We aim to make spiritual learning approachable while respecting the traditions behind each practice.
            </p>

            <p>
              Every product and course reflects our commitment to sincerity, sacred intention, and meaningful spiritual experiences. Whether you visit our spiritual center in Chennai or connect with us online from anywhere in the world, you can explore opportunities for learning, meditation, healing practices, and self-discovery.
            </p>

            <p>
              At Omsritara, we believe spiritual growth is a personal journey shaped by awareness, intention, and consistent practice. Our purpose is to help you explore authentic spiritual guidance, traditional healing practices, inner balance, and personal transformation.
            </p>

            <p className="rounded-xl bg-[#fff8f7] px-4 py-3 font-medium text-[#a5291b]">
              Begin your journey with Omsritara and discover a meaningful path towards healing, harmony, and spiritual growth.
            </p>
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {/* Spiritually Energized Products */}
          <div className="overflow-hidden rounded-3xl border border-[#a5291b]/15 bg-gradient-to-br from-[#fff8f7] via-white to-[#fff5f3] shadow-sm">
            <div className="flex items-center gap-3 bg-gradient-to-r from-[#a5291b] via-[#8f2115] to-[#b53324] px-6 py-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                <Gem className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-bold text-white md:text-2xl">
                Buy Healing Crystals &amp; Spiritual Products Online
              </h2>
            </div>

            <div className="space-y-5 p-6 leading-8 text-gray-700 md:p-8">
              <p>
                At Omsritara, explore a thoughtfully selected range of spiritual products for meditation, mindful living, and personal spiritual practices. Our collection includes healing crystals, crystal bracelets, rings, pendants, Rudraksha malas, pendulums, spiritual statues, Reiki tools, chakra healing products, meditation accessories, and sacred energy tools associated with balance, protection, prosperity, and inner peace.
              </p>

              <p>
                If you want to buy healing crystals online, our online crystal shop offers options for different spiritual interests and practices. We place importance on ethical sourcing and product preparation, with products spiritually cleansed, energized through sacred rituals, and personally energized by Guru Matha before reaching you.
              </p>

              <p>
                Whether you are exploring spirituality for the first time or already practicing healing techniques, discover products that complement meditation, chakra balancing, emotional healing, and spiritual growth while adding meaningful intention to your everyday practices.
              </p>
            </div>
          </div>

          {/* Sacred Three-Day Energizing Process */}
          <div className="overflow-hidden rounded-3xl border border-[#a5291b]/15 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#a5291b]/10 bg-gradient-to-r from-[#fff8f7] to-white px-6 py-5">
              <h2 className="text-2xl font-bold text-[#a5291b]">
                Sacred Three-Day Energizing Process
              </h2>
              <span className="rounded-full bg-[#a5291b]/10 px-3 py-1 text-xs font-semibold text-[#a5291b]">
                3-Day Sacred Ritual
              </span>
            </div>

            <div className="p-6 md:p-8">
              <p className="leading-8 text-gray-700">
                At Omsritara, our Sacred Three-Day Energizing Process is an important part of product preparation. Each product undergoes a traditional spiritual preparation process before dispatch, reflecting our commitment to careful handling, sacred rituals, and meaningful spiritual intentions.
              </p>

              <div className="mt-8">
                <h3 className="mb-4 text-lg font-semibold text-[#a5291b]">
                  What Happens During the Three-Day Process?
                </h3>

                <div className="grid gap-4 md:grid-cols-2">
                  {energizingSteps.map(({ step, title, text, icon: Icon, fullWidth }) => (
                    <div
                      key={step}
                      className={`group rounded-2xl border border-[#a5291b]/10 bg-gradient-to-br from-[#fffaf9] to-[#fff4f2] p-5 transition hover:-translate-y-0.5 hover:border-[#a5291b]/30 hover:shadow-sm ${
                        fullWidth ? "md:col-span-2" : ""
                      }`}
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#a5291b] text-white">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="font-semibold text-[#a5291b]">
                            ✨ {title}:
                          </span>
                        </div>
                        <span className="text-xs font-bold tracking-widest text-[#a5291b]/40">
                          {step}
                        </span>
                      </div>
                      <p className="text-sm leading-7 text-gray-700">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 rounded-2xl border-l-4 border-[#a5291b] bg-[#fff8f7] p-5">
                <p className="leading-8 text-gray-700">
                  This process reflects Omsritara&apos;s dedication to spiritual traditions, thoughtful preparation, and the sacred intention behind every product.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {/* Spiritual Healing Services */}
          <div className="overflow-hidden rounded-3xl border border-[#a5291b]/15 bg-white shadow-sm">
            <div className="flex items-center gap-3 bg-gradient-to-r from-[#a5291b] via-[#8f2115] to-[#b53324] px-6 py-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                <Heart className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold text-white md:text-2xl">
                Spiritual Healing Services in Chennai
              </h3>
            </div>

            <div className="p-6 md:p-8">
              <p className="mb-6 leading-8 text-gray-700">
                Explore spiritual healing services in Chennai at Omsritara, where traditional practices and personalized guidance come together to support your journey towards emotional well-being, self-awareness, and inner harmony. Our sessions offer a space to explore spiritual practices at your own pace.
              </p>

              <h4 className="mb-4 text-lg font-semibold text-[#a5291b]">
                Our Spiritual Healing Services Include:
              </h4>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {healingServices.map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-2.5 rounded-xl border border-[#a5291b]/10 bg-[#fff8f7] px-4 py-3 text-sm font-medium text-gray-800 transition hover:border-[#a5291b]/30 hover:bg-[#fff0ed]"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#a5291b]" />
                    <span>{service}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4 leading-8 text-gray-700">
                <p>
                  Each session is approached with compassion, individual attention, and respect for your personal beliefs. Through these spiritual practices, you can explore emotional and energetic blockages, reflect on personal challenges, and develop greater clarity, confidence, and spiritual awareness.
                </p>
                <p className="font-medium text-[#a5291b]">
                  Connect with Omsritara to learn more about our healing services and find an approach that aligns with your personal interests and spiritual journey.
                </p>
              </div>
            </div>
          </div>

          {/* Spiritual Classes & Certified Courses */}
          <div className="overflow-hidden rounded-3xl border border-[#a5291b]/15 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#a5291b] via-[#8f2115] to-[#b53324] px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <h3 className="text-xl font-bold text-white md:text-2xl">
                  Spiritual Classes &amp; Certified Courses Online &amp; Offline
                </h3>
              </div>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                Tamil &amp; English
              </span>
            </div>

            <div className="p-6 md:p-8">
              <p className="mb-6 leading-8 text-gray-700">
                Explore spiritual classes and certified courses at Omsritara, available online and offline in Tamil and English. Our learning programs combine traditional spiritual knowledge with practical instruction, welcoming beginners and experienced practitioners interested in developing their spiritual understanding and healing skills.
              </p>

              <h4 className="mb-4 text-lg font-semibold text-[#a5291b]">
                Explore Our 24+ Spiritual Courses
              </h4>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {certifiedCourses.map((course, idx) => (
                  <div
                    key={course}
                    className="flex items-center gap-3 rounded-xl border border-[#a5291b]/10 bg-[#fff8f7] px-4 py-3 text-sm font-medium text-gray-800 transition hover:-translate-y-0.5 hover:border-[#a5291b]/30 hover:shadow-sm"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#a5291b]/10 text-xs font-bold text-[#a5291b]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{course}</span>
                  </div>
                ))}
              </div>

              <p className="mt-6 leading-8 text-gray-700">
                Each course includes structured lessons, practical demonstrations, study materials, and certification. Learn online from anywhere in the world or attend our Chennai training centre, with guidance rooted in traditional spiritual practices and the blessings of Guru Matha.
              </p>
            </div>
          </div>

          {/* Why Thousands Trust Omsritara */}
          <div className="rounded-3xl border border-[#a5291b]/15 bg-gradient-to-br from-[#fff5f3] via-white to-[#fffaf9] p-6 shadow-sm md:p-8">
            <h3 className="mb-6 text-2xl font-bold text-[#a5291b]">
              Why Thousands Trust Omsritara for Spiritual Healing &amp; Wellness
            </h3>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-[#a5291b]/10 bg-white p-5 shadow-sm">
                <div className="mb-3 h-1 w-10 rounded-full bg-[#a5291b]" />
                <p className="text-sm leading-7 text-gray-700">
                  Choosing spiritual healing is personal, so sincere intentions and trusted guidance matter. Omsritara brings authenticity, quality, genuine care, and respect for ancient traditions to every service and product. We aim to support meaningful spiritual growth through clear information and thoughtful guidance.
                </p>
              </div>

              <div className="rounded-2xl border border-[#a5291b]/10 bg-white p-5 shadow-sm">
                <div className="mb-3 h-1 w-10 rounded-full bg-[#c98a3b]" />
                <p className="text-sm leading-7 text-gray-700">
                  Our healing crystals and spiritual products are carefully selected with purpose. They are ethically sourced, spiritually cleansed, energized through sacred rituals, and personally energized by Guru Matha. This care makes Omsritara a trusted choice for authentic spiritual products and holistic healing solutions.
                </p>
              </div>

              <div className="rounded-2xl border border-[#a5291b]/10 bg-white p-5 shadow-sm">
                <div className="mb-3 h-1 w-10 rounded-full bg-[#a5291b]" />
                <p className="text-sm leading-7 text-gray-700">
                  We offer personalized guidance, practical learning, and supportive healing experiences for beginners and experienced practitioners. Explore options for emotional balance, protection, meditation support, prosperity, and personal transformation, with authenticity and compassion.
                </p>
              </div>
            </div>
          </div>

          {/* Our Areas of Expertise */}
          <div className="overflow-hidden rounded-3xl border border-[#a5291b]/15 bg-white shadow-sm">
            <div className="flex items-center gap-3 bg-gradient-to-r from-[#a5291b] via-[#8f2115] to-[#b53324] px-6 py-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                <Compass className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold text-white md:text-2xl">
                Explore Spiritual Healing &amp; Personal Growth Practices
              </h3>
            </div>

            <div className="p-6 md:p-8">
              <p className="mb-6 leading-8 text-gray-700">
                Omsritara offers guidance across traditional spiritual sciences and modern holistic practices. Explore approaches that may support balance, clarity, self-awareness, and personal growth, with options suited to individual needs.
              </p>

              <h4 className="mb-4 text-lg font-semibold text-[#a5291b]">
                Areas of Practice
              </h4>

              <div className="flex flex-wrap gap-2.5">
                {practiceAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-[#a5291b]/20 bg-[#fff8f7] px-4 py-2 text-sm font-medium text-gray-800 transition hover:border-[#a5291b] hover:bg-[#a5291b] hover:text-white"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <p className="mt-6 leading-8 text-gray-700">
                Our services and courses combine practical knowledge with opportunities to develop emotional well-being, self-awareness, and spiritual understanding. Learn about each approach and choose practices that feel relevant to your personal journey.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {/* Learn Online or Offline */}
          <div className="overflow-hidden rounded-3xl border border-[#a5291b]/15 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-[#a5291b] via-[#8f2115] to-[#b53324] px-6 py-4">
              <h3 className="text-xl font-bold text-white md:text-2xl">
                Online &amp; Offline Spiritual Courses in Chennai
              </h3>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                Flexible Formats
              </span>
            </div>

            <div className="space-y-5 p-6 leading-8 text-gray-700 md:p-8">
              <p>
                Choose a format that suits your routine and learning preferences. Omsritara provides online and offline spiritual classes and certification courses for learners at different stages of their spiritual journey.
              </p>

              <p>
                Our online programs allow students anywhere in the world to follow structured lessons, join guided practice, access study materials, and receive certification. Those who prefer hands-on learning can attend offline training sessions in Chennai, featuring live demonstrations, practical exercises, personal guidance, and interactive learning in a supportive environment.
              </p>

              <p className="rounded-xl bg-[#fff8f7] px-4 py-3 font-medium text-[#a5291b]">
                Classes are available in Tamil and English, making spiritual education accessible to a wider community of learners.
              </p>
            </div>
          </div>

          {/* Serving India & Spiritual Seekers Worldwide */}
          <div className="overflow-hidden rounded-3xl border border-[#a5291b]/15 bg-gradient-to-br from-[#fff8f7] to-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-[#a5291b]/10 px-6 py-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#a5291b]/10 text-[#a5291b]">
                <Globe className="h-5 w-5" />
              </span>
              <h4 className="text-xl font-bold text-[#a5291b] md:text-2xl">
                Spiritual Products &amp; Healing Services Across India &amp; Worldwide
              </h4>
            </div>

            <div className="space-y-5 p-6 leading-8 text-gray-700 md:p-8">
              <p>
                Omsritara connects with customers and students in Chennai, Tamil Nadu, and across India through online products, spiritual healing services, and certification courses. Our online offerings reach people worldwide with ease.
              </p>

              <p>
                From India, Singapore, Malaysia, the United Arab Emirates, Australia, Canada, the United Kingdom, and the United States to other locations, you can explore our spiritually energized products, healing services, and learning programs wherever you are.
              </p>

              <p>
                We aim to make authentic spiritual knowledge and holistic healing easier to access, so spiritual seekers can discover meaningful guidance and practices wherever life takes them.
              </p>
            </div>
          </div>

          {/* Our Commitment to Authenticity */}
          <div className="overflow-hidden rounded-3xl border border-[#a5291b]/15 bg-white shadow-sm">
            <div className="flex items-center gap-3 bg-gradient-to-r from-[#a5291b] via-[#8f2115] to-[#b53324] px-6 py-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h4 className="text-xl font-bold text-white md:text-2xl">
                Authentic Spiritual Knowledge, Products &amp; Healing Practices
              </h4>
            </div>

            <div className="p-6 md:p-8">
              <p className="mb-6 leading-8 text-gray-700">
                At Omsritara, authenticity shapes how we share spiritual knowledge and develop our courses. We draw on traditional spiritual practices, explaining them in practical, accessible ways for today’s seekers.
              </p>

              <h5 className="mb-4 text-lg font-semibold text-[#a5291b]">
                Our Commitment Includes:
              </h5>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {commitmentItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-[#a5291b]/10 bg-[#fff8f7] p-3.5 text-sm font-medium text-gray-800 transition hover:border-[#a5291b]/30"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#a5291b]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <p className="mt-6 leading-8 text-gray-700">
                We approach each product and service with care for quality, trust, and spiritual integrity. By connecting sacred traditions with clear, practical guidance, we help individuals explore their inner values and build a more meaningful connection with their spiritual path in ways that feel right.
              </p>
            </div>
          </div>

          {/* Begin Your Spiritual Journey */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#a5291b] via-[#8c2014] to-[#68140b] p-8 text-white shadow-xl md:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#f4c27a]/15 blur-2xl" />

            <div className="relative">
              <h4 className="mb-5 text-2xl font-bold leading-snug md:text-3xl">
                Begin Your Spiritual Journey with Authentic Healing &amp; Guidance
              </h4>

              <div className="space-y-4 leading-8 text-white/90">
                <p>
                  Taking a first step can be easier when you know where to turn. At Omsritara, explore healing crystals, spiritual products, Reiki training, holistic healing, meditation, and certified spiritual courses, with guidance to help you find options that suit your interests.
                </p>

                <p>
                  Browse our spiritually energized products, take part in online or offline courses, and learn about healing practices rooted in ancient wisdom. Guru Matha offers guidance as you explore approaches associated with balance, inner peace, and lasting spiritual growth.
                </p>

                <p>
                  When you feel ready, connect with Omsritara to learn more and choose your next meaningful step.
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-base font-semibold tracking-wide text-white backdrop-blur-sm md:text-lg">
                <Sparkles className="h-4 w-4 text-[#ffd79a]" />
                <span>Discover. Heal. Transform. Grow with Omsritara.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {!showMore && (
        <div className="pointer-events-none relative -mt-24 h-24 bg-gradient-to-t from-[#fff8f7] via-[#fff8f7]/90 to-transparent" />
      )}

      <div className="mt-4 flex justify-center md:justify-start">
        <button
          onClick={() => setShowMore(!showMore)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#a5291b] to-[#8a1f13] px-7 py-2.5 font-medium text-white shadow-sm transition hover:scale-[1.02] hover:shadow-md active:scale-[0.99]"
        >
          <span>{showMore ? "Read Less" : "Read More"}</span>
          {showMore ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
      </div>
    </section>
  );
}
