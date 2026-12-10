import React from 'react';
import { Sparkles, Compass, Gem, ShieldCheck, GraduationCap } from 'lucide-react';
import HealingCrystalsSection from './HealingCrystalsSection';
import BrandStorySection from './BrandStorySection';

const aboutBlocks = [
    {
        title: 'Welcome to Omsritara',
        icon: Sparkles,
        content: (
            <>
                <span className="font-semibold text-[#a5291b]">Omsritara</span> brings authentic spiritual healing, healing crystals, Reiki training, holistic wellness, and certified spiritual courses. Operating under Anandat Bhavati Private Limited, we draw on traditional healing wisdom alongside modern holistic practices. Explore resources and services connected with emotional healing, inner peace, spiritual growth, and positive transformation, with information designed to help you make considered choices.
            </>
        ),
    },
    {
        title: 'Our Guidance and Purpose',
        icon: Compass,
        content: (
            <>
                Omsritara was founded under the guidance of <span className="font-semibold text-[#a5291b]">Guru Matha</span>, an Ambal Upasaki, Reiki Master, and Spiritual Healer. Our aim is to make spiritual knowledge, healing practices, and sacred energy tools more accessible. Whether you are new to spirituality or continuing an established healing journey, you can explore learning opportunities, products, and guidance suited to your interests.
            </>
        ),
    },
    {
        title: 'Spiritual Products for Everyday Practice',
        icon: Gem,
        content:
            'Our range includes healing crystals, crystal bracelets, rings, pendants, Rudraksha malas, pendulums, spiritual statues, Reiki tools, chakra healing products, and meditation accessories. Each category offers different ways to bring spiritual symbolism and mindful intention into routines, meditation, or devotional practices.',
    },
    {
        title: 'Careful Product Preparation',
        icon: ShieldCheck,
        content:
            'We place importance on product selection and preparation. Omsritara states that its products are ethically sourced, spiritually cleansed, energized through sacred rituals, and personally energized by Guru Matha before dispatch. These practices reflect the intention behind items chosen for spiritual practices involving healing, protection, abundance, meditation, and emotional well-being. Individual experiences and beliefs may vary.',
    },
    {
        title: 'Reiki Learning and Spiritual Services',
        icon: GraduationCap,
        content:
            'Alongside our product collection, Omsritara offers online and offline Reiki training, spiritual healing sessions, meditation guidance, Akashic Records, chakra healing, energy healing, and spiritual counselling. We also provide more than 24 certified spiritual courses. Programs are available in Tamil and English, helping students across India and globally access spiritual learning in a language they understand.',
    },
];

const AboutSection: React.FC = () => {
    return (
        <section className="px-4 py-6 md:py-10">
            <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#a5291b]/15 bg-gradient-to-b from-[#fff7f5] via-white to-[#fffaf9] p-6 shadow-md md:p-10">
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#a5291b]/5 blur-3xl" />

                <div className="relative mb-8 border-b border-[#a5291b]/15 pb-6">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#a5291b]/20 bg-[#fff2ef] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#a5291b]">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Omsritara • Anandat Bhavati Private Limited</span>
                    </div>
                    <h1 className="text-3xl font-bold leading-tight text-[#a5291b] md:text-4xl">
                        Explore Spiritual Products, Healing Crystals &amp; Reiki Courses Online
                    </h1>
                </div>

                <div className="relative grid gap-5 md:grid-cols-2">
                    {aboutBlocks.map(({ title, icon: Icon, content }, index) => (
                        <div
                            key={title}
                            className={`rounded-2xl border border-[#a5291b]/10 bg-white/90 p-5 shadow-sm transition hover:border-[#a5291b]/25 hover:shadow-md ${
                                index === 0 ? 'md:col-span-2 bg-gradient-to-r from-[#fff8f7] to-white' : ''
                            }`}
                        >
                            <div className="mb-3 flex items-center gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#a5291b]/10 text-[#a5291b]">
                                    <Icon className="h-4 w-4" />
                                </span>
                                <h2 className="text-lg font-semibold text-[#a5291b] md:text-xl">
                                    {title}
                                </h2>
                            </div>
                            <p className="text-sm leading-7 text-gray-700 md:text-base md:leading-8">
                                {content}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* <HealingCrystalsSection/> */}

            <div className="mx-auto my-10 w-full max-w-3xl">
                <div className="rounded-3xl border border-[#a5291b]/15 bg-gradient-to-br from-[#fff8f7] to-white p-2 shadow-md md:p-3">
                    <div className="relative h-0 overflow-hidden rounded-2xl pb-[56.25%]">
                        <iframe
                            src="https://www.youtube.com/embed/Fx3LtSscbXY?si=Td4wmlIPUbT_4yDn"
                            title="Omsritara Introduction Video"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                            className="absolute left-0 top-0 h-full w-full"
                        ></iframe>
                    </div>
                </div>
            </div>

            <BrandStorySection />
        </section>
    );
};

export default AboutSection;
