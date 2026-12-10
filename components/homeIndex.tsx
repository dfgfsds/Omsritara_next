import Head from "next/head";

export default function HomeIndex() {
    const shareImage = "https://www.omsritara.in/banner1.jpg";

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Why choose Omsritara for spiritual healing and Reiki training?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Omsritara, operating under Anandat Bhavati Private Limited, is a spiritual wellness centre guided by Guru Matha. We provide authentic spiritual healing services, Reiki certification courses, holistic wellness programs, and spiritually energized products. Our approach brings traditional practices, learning opportunities, and personal guidance together for people exploring spiritual well-being."
                }
            },
            {
                "@type": "Question",
                "name": "Are all products at Omsritara personally energized by Guru Matha?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Our healing crystals, bracelets, rings, pendants, Rudraksha malas, pendulums, Yantras, and other spiritual products are ethically sourced, spiritually cleansed, energized through sacred rituals, and personally energized by Guru Matha before dispatch. Product preparation is part of our effort to respect the traditions and intentions associated with each item."
                }
            },
            {
                "@type": "Question",
                "name": "What spiritual healing services and courses does Omsritara offer?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our offerings include Reiki Healing, Reiki certification, Crystal Healing, Chakra Healing, Akashic Records, Angel Reiki, Shamballa Reiki, Lama Fera, Quantum Healing, Pendulum Dowsing, Sujok Therapy, Numerology, Meditation, Spiritual Counseling, Aura Cleansing, Energy Healing, Thanthrigam (Tantra), Shamanism, and more than 24 certified spiritual courses. Programs are available in Tamil and English."
                }
            },
            {
                "@type": "Question",
                "name": "Can I learn Reiki and spiritual healing online from anywhere?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Students across India and worldwide can join Omsritara's online Reiki certification, spiritual healing courses, and holistic wellness programs. Learning includes guided lessons, practical demonstrations, study materials, and certification, allowing you to study remotely. Explore course details to understand the learning format before enrolling."
                }
            },
            {
                "@type": "Question",
                "name": "What makes Omsritara different from other spiritual wellness centres?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Omsritara brings traditional spiritual practices and practical learning together under Guru Matha's guidance. Students can choose from 24+ certified courses, online and offline learning formats, personalized guidance, and holistic wellness services. This range allows learners and spiritual seekers to explore options that suit their interests and stage of learning."
                }
            }
        ]
    };

    const graphSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": "https://www.omsritara.in/#website",
                "url": "https://www.omsritara.in/",
                "name": "Omsritara",
                "description": "Explore spiritual products, healing crystals, Reiki training, spiritual healing services and certified spiritual courses at Omsritara.",
                "publisher": {
                    "@id": "https://www.omsritara.in/#organization"
                },
                "inLanguage": "en-IN"
            },
            {
                "@type": "Organization",
                "@id": "https://www.omsritara.in/#organization",
                "name": "Omsritara",
                "legalName": "Anandat Bhavati Private Limited",
                "url": "https://www.omsritara.in/",
                "email": "info@omsritara.com",
                "telephone": [
                    "+91 7092973555",
                    "+91 7092372555"
                ],
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "46, Giri Road, Satyamurthy Nagar, T. Nagar",
                    "addressLocality": "Chennai",
                    "addressRegion": "Tamil Nadu",
                    "postalCode": "600017",
                    "addressCountry": "IN"
                },
                "contactPoint": [
                    {
                        "@type": "ContactPoint",
                        "telephone": "+91 7092973555",
                        "contactType": "customer support",
                        "availableLanguage": "English"
                    },
                    {
                        "@type": "ContactPoint",
                        "telephone": "+91 7092372555",
                        "contactType": "customer support",
                        "availableLanguage": "Tamil"
                    }
                ]
            },
            {
                "@type": "WebPage",
                "@id": "https://www.omsritara.in/#webpage",
                "url": "https://www.omsritara.in/",
                "name": "Spiritual Products, Healing Crystals & Reiki Courses | Omsritara",
                "description": "Shop healing crystals and spiritual products at Omsritara. Explore Reiki training, spiritual healing services and certified courses online and in Chennai.",
                "isPartOf": {
                    "@id": "https://www.omsritara.in/#website"
                },
                "about": {
                    "@id": "https://www.omsritara.in/#organization"
                },
                "inLanguage": "en-IN"
            }
        ]
    };

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://www.omsritara.in/#localbusiness",
        "name": "OMSRITARA",
        "alternateName": "Omsritara",
        "url": "https://www.omsritara.in/",
        "email": "info@omsritara.com",
        "telephone": "+91 7092973555",
        "priceRange": "$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "1st Floor, 46, Giri Rd, Satyamurthy Nagar, T. Nagar",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "600017",
            "addressCountry": "IN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": "13.0418",
            "longitude": "80.2341"
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday"
                ],
                "opens": "10:00",
                "closes": "19:00"
            }
        ],
        "sameAs": [
            "https://www.facebook.com/omsritarafoundation/",
            "https://www.facebook.com/omsritaraenglish",
            "https://www.instagram.com/omsritara/",
            "https://www.instagram.com/om_sritara_satsang",
            "https://x.com/Omsritara",
            "https://www.youtube.com/@OMSRITARA_",
            "https://www.youtube.com/@OmsritaraSatsang"
        ]
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": "https://www.omsritara.in/#breadcrumb",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.omsritara.in/"
            }
        ]
    };

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": "https://www.omsritara.in/#service",
        "name": "Omsritara Spiritual Healing Services",
        "description": "Omsritara offers authentic spiritual healing services, Reiki certification courses, meditation, Akashic Records, crystal healing, chakra balancing, holistic wellness programs and spiritual guidance under Guru Matha.",
        "provider": {
            "@id": "https://www.omsritara.in/#organization"
        },
        "serviceType": [
            "Spiritual Healing",
            "Reiki Healing",
            "Reiki Certification",
            "Crystal Healing",
            "Meditation",
            "Holistic Wellness",
            "Spiritual Counseling"
        ],
        "areaServed": [
            {
                "@type": "Country",
                "name": "India"
            },
            {
                "@type": "Place",
                "name": "Worldwide"
            }
        ],
        "availableLanguage": [
            "English",
            "Tamil"
        ],
        "audience": {
            "@type": "Audience",
            "audienceType": [
                "Spiritual Seekers",
                "Students",
                "Working Professionals",
                "Reiki Practitioners",
                "Meditation Practitioners",
                "Holistic Wellness Enthusiasts"
            ]
        },
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Spiritual Healing Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Reiki Healing"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Reiki Certification Courses"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Crystal Healing"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Akashic Records Reading"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Meditation"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Spiritual Counseling"
                    }
                }
            ]
        }
    };

    const productCollectionSchema = {
        "@context": "https://schema.org",
        "@type": "ProductCollection",
        "@id": "https://www.omsritara.in/#products",
        "name": "Omsritara Spiritual Products",
        "url": "https://www.omsritara.in/shop",
        "image": shareImage,
        "description": "Explore Omsritara's collection of healing crystals, crystal bracelets, crystal rings, pendants, Rudraksha malas, meditation accessories and spiritually energized products prepared under the guidance of Guru Matha.",
        "brand": {
            "@id": "https://www.omsritara.in/#organization"
        },
        "manufacturer": {
            "@id": "https://www.omsritara.in/#organization"
        },
        "category": [
            "Healing Crystals",
            "Crystal Jewellery",
            "Spiritual Products",
            "Meditation Accessories"
        ],
        "keywords": [
            "Healing Crystals",
            "Crystal Bracelets",
            "Crystal Rings",
            "Crystal Pendants",
            "Rudraksha",
            "Spiritual Products",
            "Meditation Accessories"
        ],
        "hasPart": [
            {
                "@type": "ProductCollection",
                "name": "Healing Crystals"
            },
            {
                "@type": "ProductCollection",
                "name": "Crystal Bracelets"
            },
            {
                "@type": "ProductCollection",
                "name": "Crystal Rings"
            },
            {
                "@type": "ProductCollection",
                "name": "Crystal Pendants"
            },
            {
                "@type": "ProductCollection",
                "name": "Rudraksha Malas"
            },
            {
                "@type": "ProductCollection",
                "name": "Meditation Accessories"
            }
        ],
        "offers": {
            "@type": "AggregateOffer",
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "seller": {
                "@id": "https://www.omsritara.in/#organization"
            }
        },
        "potentialAction": {
            "@type": "ViewAction",
            "target": "https://www.omsritara.in/shop",
            "name": "Browse Spiritual Products"
        }
    };

    const additionalSchemas = [
        localBusinessSchema,
        breadcrumbSchema,
        serviceSchema,
        productCollectionSchema
    ];

    return (
        <>
            <Head>
                {/* Primary Meta */}
                <title>Spiritual Products, Healing Crystals &amp; Reiki Courses | Omsritara</title>
                <meta
                    name="description"
                    content="Shop healing crystals and spiritual products at Omsritara. Explore Reiki training, spiritual healing services and certified courses online and in Chennai."
                />
                <meta
                    name="keywords"
                    content="spiritual products online, healing crystals online, online crystal shop, buy healing crystals online, Reiki training, Reiki courses Chennai, spiritual healing Chennai, spiritual wellness centre, holistic healing, crystal jewellery, gemstone bracelets, Rudraksha malas, chakra healing products, meditation accessories, spiritual courses online, certified spiritual courses, Reiki certification courses, spiritual guidance, energy healing, Omsritara"
                />
                <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />

                {/* Author / Publisher / Copyright / Language */}
                <meta name="author" content="Omsritara" />
                <meta name="publisher" content="Anandat Bhavati Private Limited" />
                <meta name="copyright" content="© 2026 Omsritara" />
                <meta httpEquiv="content-language" content="en-IN" />

                {/* Canonical & Image Src */}
                <link rel="canonical" href="https://www.omsritara.in/" />
                <link rel="image_src" href={shareImage} />

                {/* Theme Color */}
                <meta name="theme-color" content="#a5291b" />

                {/* Mobile Optimization */}
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta name="apple-mobile-web-app-title" content="Omsritara" />
                <meta name="apple-mobile-web-app-status-bar-style" content="default" />
                <meta name="mobile-web-app-capable" content="yes" />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="en_IN" />
                <meta property="og:site_name" content="Omsritara" />
                <meta property="og:title" content="Spiritual Products, Healing Crystals & Reiki Courses | Omsritara" />
                <meta
                    property="og:description"
                    content="Explore healing crystals, spiritual products, Reiki training, spiritual healing services and certified courses at Omsritara."
                />
                <meta property="og:url" content="https://www.omsritara.in/" />
                <meta property="og:image" content={shareImage} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:image:alt" content="Omsritara spiritual products, healing crystals and Reiki courses" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Spiritual Products, Healing Crystals & Reiki Courses | Omsritara" />
                <meta
                    name="twitter:description"
                    content="Discover healing crystals, spiritual products, Reiki training and spiritual healing services at Omsritara."
                />
                <meta name="twitter:image" content={shareImage} />
                <meta name="twitter:image:alt" content="Omsritara spiritual products, healing crystals and Reiki courses" />

                {/* Contact */}
                <meta name="contact" content="info@omsritara.in" />
                <meta name="reply-to" content="info@omsritara.in" />
                <meta name="owner" content="Anandat Bhavati Private Limited" />

                {/* Geographic */}
                <meta name="geo.region" content="IN-TN" />
                <meta name="geo.placename" content="Chennai, Tamil Nadu" />

                {/* Referrer & Format Detection */}
                <meta name="referrer" content="strict-origin-when-cross-origin" />
                <meta name="format-detection" content="+91 7092973555" />

                {/* Structured Data: FAQPage */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(faqSchema),
                    }}
                />

                {/* Structured Data: WebSite, Organization, WebPage Graph */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(graphSchema),
                    }}
                />

                {/* Additional Structured Data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(additionalSchemas),
                    }}
                />
            </Head>
        </>
    );
}
