"use client";

import React, { useState } from "react";
import { HelpCircle, Plus } from "lucide-react";

type FaqItem = {
    id: number;
    question: string;
    answer: string;
};

const defaultFaqs: FaqItem[] = [
    {
        id: 1,
        question: "Why choose Omsritara for spiritual healing and Reiki training?",
        answer:
            "Omsritara, operating under Anandat Bhavati Private Limited, is a spiritual wellness centre guided by Guru Matha. We provide authentic spiritual healing services, Reiki certification courses, holistic wellness programs, and spiritually energized products. Our approach brings traditional practices, learning opportunities, and personal guidance together for people exploring spiritual well-being.",
    },
    {
        id: 2,
        question: "Are all products at Omsritara personally energized by Guru Matha?",
        answer:
            "Yes. Our healing crystals, bracelets, rings, pendants, Rudraksha malas, pendulums, Yantras, and other spiritual products are ethically sourced, spiritually cleansed, energized through sacred rituals, and personally energized by Guru Matha before dispatch. Product preparation is part of our effort to respect the traditions and intentions associated with each item.",
    },
    {
        id: 3,
        question: "What spiritual healing services and courses does Omsritara offer?",
        answer:
            "Our offerings include Reiki Healing, Reiki certification, Crystal Healing, Chakra Healing, Akashic Records, Angel Reiki, Shamballa Reiki, Lama Fera, Quantum Healing, Pendulum Dowsing, Sujok Therapy, Numerology, Meditation, Spiritual Counseling, Aura Cleansing, Energy Healing, Thanthrigam (Tantra), Shamanism, and more than 24 certified spiritual courses. Programs are available in Tamil and English.",
    },
    {
        id: 4,
        question: "Can I learn Reiki and spiritual healing online from anywhere?",
        answer:
            "Yes. Students across India and worldwide can join Omsritara's online Reiki certification, spiritual healing courses, and holistic wellness programs. Learning includes guided lessons, practical demonstrations, study materials, and certification, allowing you to study remotely. Explore course details to understand the learning format before enrolling.",
    },
    {
        id: 5,
        question: "What makes Omsritara different from other spiritual wellness centres?",
        answer:
            "Omsritara brings traditional spiritual practices and practical learning together under Guru Matha's guidance. Students can choose from 24+ certified courses, online and offline learning formats, personalized guidance, and holistic wellness services. This range allows learners and spiritual seekers to explore options that suit their interests and stage of learning.",
    },
];

export default function FAQSection({
    faqs = defaultFaqs,
    className = "",
}: {
    faqs?: FaqItem[];
    className?: string;
}) {
    const [openId, setOpenId] = useState<number | null>(faqs[0]?.id ?? null);

    const toggle = (id: number) => setOpenId(openId === id ? null : id);

    return (
            <section
                className={`mx-auto my-8 max-w-5xl rounded-3xl border border-[#a5291b]/15 bg-gradient-to-b from-[#fffaf9] to-white p-6 shadow-sm sm:p-10 ${className}`}
                aria-labelledby="faq-heading"
            >
                <div className="mb-8 text-center">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#a5291b]/20 bg-[#fff3f1] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#a5291b]">
                        <HelpCircle className="h-3.5 w-3.5" />
                        <span>Quick Answers</span>
                    </div>
                    <h2
                        id="faq-heading"
                        className="text-2xl font-bold text-[#a5291b] sm:text-3xl"
                    >
                        Frequently Asked Questions
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-sm text-gray-600 sm:text-base">
                        Have a question? See the most common ones below. Click or tap a question to
                        reveal its answer.
                    </p>
                </div>

                <div className="space-y-3.5">
                    {faqs.map((item, idx) => {
                        const isOpen = openId === item.id;
                        return (
                            <div
                                key={item.id}
                                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                                    isOpen
                                        ? "border-[#a5291b]/35 bg-white shadow-md"
                                        : "border-[#a5291b]/10 bg-[#fffaf9] shadow-sm hover:border-[#a5291b]/25 hover:bg-white"
                                }`}
                            >
                                <button
                                    id={`faq-heading-${item.id}`}
                                    onClick={() => toggle(item.id)}
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-panel-${item.id}`}
                                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none"
                                >
                                    <div className="flex flex-1 items-center gap-3.5">
                                        <span
                                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                                                isOpen
                                                    ? "bg-[#a5291b] text-white"
                                                    : "bg-[#a5291b]/10 text-[#a5291b]"
                                            }`}
                                        >
                                            {String(idx + 1).padStart(2, "0")}
                                        </span>
                                        <span className="text-base font-semibold text-gray-900 sm:text-lg">
                                            {item.question}
                                        </span>
                                    </div>
                                    <span
                                        className={`flex h-8 w-8 flex-none items-center justify-center rounded-full transition-all duration-300 ${
                                            isOpen
                                                ? "rotate-45 bg-[#a5291b]/10 text-[#a5291b]"
                                                : "rotate-0 text-gray-500"
                                        }`}
                                    >
                                        <Plus className="h-5 w-5" />
                                    </span>
                                </button>

                                <div
                                    id={`faq-panel-${item.id}`}
                                    role="region"
                                    aria-labelledby={`faq-heading-${item.id}`}
                                    className={`grid transition-all duration-500 ease-in-out ${
                                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="border-t border-[#a5291b]/10 px-5 pb-5 pt-3.5 pl-16 text-sm leading-relaxed text-gray-700 sm:text-base">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
    );
}
