// JSON-LD structured data. Keep the facts (phones, address, geo) in sync with
// src/lib/config.js and Google Business Profile.

// Site-wide graph rendered in the root layout on every page.
export const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "School",
      "@id": "https://tis.edu.in/#school",
      name: "Tulas International School",
      url: "https://tis.edu.in/",
      logo: "https://tis.edu.in/logo.webp",
      image:
        "https://tis.edu.in/images/tis-campus-og.jpg",
      description:
        "Tulas International School is a CBSE-affiliated co-educational boarding school in Dehradun, Uttarakhand.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Chakrata Road, Dhoolkot",
        addressLocality: "Dehradun",
        addressRegion: "Uttarakhand",
        postalCode: "248011",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "30.3551",
        longitude: "77.8961",
      },
      telephone: "+91-9458319102",
      email: "info@tis.edu.in",
      sameAs: [
        "https://www.facebook.com/tulasinternationalschool/",
        "https://www.instagram.com/tulasinternationalschool/",
        "https://www.youtube.com/channel/UC-eRtybnv3GvfvcWxQq93zw",
      ],
    },

    {
      "@type": "LocalBusiness",
      "@id": "https://tis.edu.in/#localbusiness",
      name: "Tulas International School",
      image: "https://tis.edu.in/logo.webp",
      url: "https://tis.edu.in/",
      telephone: "+91-135-2699444",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Dhoolkot, P.O – Selaqui, Chakrata Road",
        addressLocality: "Dehradun",
        addressRegion: "Uttarakhand",
        postalCode: "248011",
        addressCountry: "IN",
      },
    },

    {
      "@type": "WebSite",
      "@id": "https://tis.edu.in/#website",
      url: "https://tis.edu.in/",
      name: "Tulas International School",
      publisher: {
        "@id": "https://tis.edu.in/#school",
      },
    },

    {
      "@type": "WebPage",
      "@id": "https://tis.edu.in/#webpage",
      url: "https://tis.edu.in/",
      name: "Boarding School in Dehradun India | Tulas International School",
      isPartOf: {
        "@id": "https://tis.edu.in/#website",
      },
      about: {
        "@id": "https://tis.edu.in/#school",
      },
      description:
        "Tulas International School is a CBSE-affiliated co-educational boarding school in Dehradun India.",
    },

    // {
    //   "@type": "Event",
    //   "@id": "https://tis.edu.in/#event",
    //   name: "Admissions Open 2026-2027",
    //   startDate: "2026-03-01T09:00:00+05:30",
    //   endDate: "2026-09-30T18:00:00+05:30",
    //   eventStatus: "https://schema.org/EventScheduled",
    //   eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    //   location: {
    //     "@type": "Place",
    //     name: "Tulas International School",
    //   },
    // },

    {
      "@type": "Course",
      "@id": "https://tis.edu.in/#course",
      name: "CBSE Boarding School Program",
      description:
        "Tulas International School offers CBSE co-ed boarding education from Class 4 to 12.",
      provider: {
        "@id": "https://tis.edu.in/#school",
      },
    },
  ],
};

// Homepage-only organisation / school entities (from the SEO sheet).
export const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://tis.edu.in/#organization",
      name: "Tulas International School",
      alternateName: "TIS",
      url: "https://tis.edu.in/",
      logo: {
        "@type": "ImageObject",
        url: "https://tis.edu.in/images/tis-campus-og.jpg",
        width: 1200,
        height: 630,
      },
      image: "https://tis.edu.in/images/tis-campus-og.jpg",
      description:
        "Tulas International School (TIS) is a top-ranked CBSE-affiliated co-ed boarding and day school in Dehradun, Uttarakhand, offering world-class residential education for boys and girls from Class 4 to 12.",
      email: "info@tis.edu.in",
      telephone: "+91-9837983791",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Dhoolkot, P.O - Selaqui, Chakrata Road",
        addressLocality: "Dehradun",
        addressRegion: "Uttarakhand",
        postalCode: "248011",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 30.3430336,
        longitude: 77.8891652,
      },
      hasMap:
        "https://www.google.com/maps/place/Tula's+International+School+-+Best+Boarding+School+in+Dehradun+(Uttarakhand)/@30.3430336,77.8865903,17z",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-9837983791",
          contactType: "admissions",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+91-135-2699444",
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      ],
      sameAs: [
        "https://www.facebook.com/tulasinternationalschool/",
        "https://twitter.com/tulas_intschool",
        "https://www.linkedin.com/school/tulas-international-school/",
        "https://www.instagram.com/tulasinternationalschool/",
        "https://www.youtube.com/channel/UC-eRtybnv3GvfvcWxQq93zw",
      ],
      areaServed: { "@type": "Country", name: "India" },
      foundingLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dehradun",
          addressRegion: "Uttarakhand",
          addressCountry: "IN",
        },
      },
    },
    {
      "@type": "School",
      "@id": "https://tis.edu.in/#school",
      name: "Tulas International School",
      alternateName: "TIS",
      url: "https://tis.edu.in/",
      logo: "https://tis.edu.in/images/tis-campus-og.jpg",
      image: "https://tis.edu.in/images/tis-campus-og.jpg",
      description:
        "CBSE-affiliated co-ed boarding school in Dehradun, Uttarakhand for boys and girls from Class 4 to 12, offering holistic residential education with a Modern Gurukul approach.",
      email: "info@tis.edu.in",
      telephone: "+91-9837983791",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Dhoolkot, P.O - Selaqui, Chakrata Road",
        addressLocality: "Dehradun",
        addressRegion: "Uttarakhand",
        postalCode: "248011",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 30.3430336,
        longitude: 77.8891652,
      },
      sameAs: [
        "https://www.facebook.com/tulasinternationalschool/",
        "https://twitter.com/tulas_intschool",
        "https://www.linkedin.com/school/tulas-international-school/",
        "https://www.instagram.com/tulasinternationalschool/",
        "https://www.youtube.com/channel/UC-eRtybnv3GvfvcWxQq93zw",
      ],
      parentOrganization: { "@id": "https://tis.edu.in/#organization" },
    },
  ],
};

// NOTE: thumbnailUrl / contentUrl are not image / video files, so Google
// cannot use this VideoObject — ask the SEO team for the real video URLs.
export const HOME_VIDEO_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": "Tulas International School",
  "description": "Discover the Best Boarding School in Uttarakhand, India - Tulas International School for a World-class Education. Join Our Top-ranked CBSE Boarding School With a Co-ed, Residential Campus in Dehradun. Boarding Schools Admission Open 2027-2028",
  "thumbnailUrl": "https://tis.edu.in",
  "uploadDate": "2024-03-25T09:00:00+05:30",
  "contentUrl": "https://tis.edu.in/virtual-tour/",
  "embedUrl": "https://tis.edu.in/virtual-tour/",
  "potentialAction": {
    "@type": "SeekToAction",
    "target": "https://tis.edu.in/virtual-tour/={seek_to_second_number}",
    "startOffset-input": "required name=seek_to_second_number"
  }
};

// /blog/ listing page.
export const BLOG_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://tis.edu.in/blog/"
  },
  "headline": "Best Boarding School in Dehradun, India | Tulas International School",
  "description":
    "Discover the Best Boarding School in Uttarakhand, India - Tulas International School for a World-class Education. Join Our Top-ranked CBSE Boarding School With a Co-ed, Residential Campus.",
  "image": "https://tis.edu.in/pages/blog/blogs.webp",
  "author": {
    "@type": "Organization",
    "name": "Tulas International School",
    "url": "https://tis.edu.in/"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Tulas International School",
    "logo": {
      "@type": "ImageObject",
      "url": "https://tis.edu.in/logo.webp"
    }
  },
  "datePublished": "2025-04-01T14:30:00Z",
  "dateModified": "2025-08-18T14:30:00Z"
};
