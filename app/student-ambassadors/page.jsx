import Breadcrumb from '../components/Breadcrumb'
import Image from 'next/image'
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';

export const metadata = {
  title: "Indian Students in Finland: Student Success Stories & Experiences",
  description: "Explore inspiring experiences of Indian students in Finland. Discover their university journeys, courses, admission experiences and student life with expert guidance.",
  keywords: [
      "Indian students in Finland",
      "Indian students studying in Finland",
      "student experiences in Finland",
      "Indian students success stories",
      "study in Finland",
      "Finland student life",
      "Finland university admissions",
      "Finland study abroad",
      "Indian students abroad",
      "Finland education for Indians"
  ],
  alternates: {
    canonical: "https://www.studyinfinland.in/student-ambassadors/"
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title:
      "Indian Students in Finland: Student Success Stories & Experiences",
    description:
      "Explore inspiring experiences of Indian students in Finland. Discover their university journeys, courses, admission experiences and student life with expert guidance.",
    url:
      "https://www.studyinfinland.in/student-ambassadors/",
    siteName: "Study in Finland Centre",
    images: [
      {
        url:
          "https://www.studyinfinland.in/images/student-ambassadors/student-01.webp",
        width: 1200,
        height: 630,
        alt: "Student Experiences in Finland",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Indian Students in Finland: Student Success Stories & Experiences",
    description:
      "Explore inspiring experiences of Indian students in Finland. Discover their university journeys, courses, admission experiences and student life with expert guidance.",
    images: [
      "https://www.studyinfinland.in/images/student-ambassadors/student-01.webp",
    ],
  },
}

const page = () => {

  const students = [
  {
    "name": "Angad Dev",
    "university": "XAMK – South-Eastern Finland University of Applied Sciences",
    "country": "Finland",
    "course": "Entrepreneurship and Startups",
    "img_url": "/images/student-ambassadors/student-01.webp",
    "testimonial": "My journey towards studying in Finland has been an exciting experience. The guidance I received throughout the admission and visa preparation process helped me understand each step clearly. From arranging documents to completing the necessary formalities, the support made the process easier to manage. I am looking forward to starting my academic journey at XAMK and exploring new opportunities in Finland."
  },
  {
    "name": "Bhavyata Bharatbhai Bhatt",
    "university": "University of Vaasa",
    "country": "Finland",
    "course": "Master's in Software Engineering",
    "img_url": "/images/student-ambassadors/student-02.webp",
    "testimonial": "Studying in Finland has been an important step towards achieving my academic and professional goals. The admission and visa process involved several formalities, but having proper guidance helped me stay organised and confident. I am excited to pursue my Master's in Software Engineering at the University of Vaasa and gain international academic exposure."
  },
  {
    "name": "Jagrit Handa",
    "university": "SAMK – Satakunta University of Applied Sciences",
    "country": "Finland",
    "course": "Bachelor's in Computer Science",
    "img_url": "/images/student-ambassadors/student-03.webp",
    "testimonial": "Choosing Finland for my higher education has been an exciting decision. The entire preparation process helped me understand the admission requirements, documentation and visa formalities better. I am happy to take this step towards my future and look forward to learning new skills while studying Computer Science at SAMK."
  },
  {
    "name": "Kajal",
    "university": "Karelia University of Applied Sciences",
    "country": "Finland",
    "course": "BBA – International Business Management",
    "img_url": "/images/student-ambassadors/student-04.webp",
    "testimonial": "My dream of pursuing international education is becoming a reality with my study plans in Finland. Understanding the admission and visa requirements was an important part of my journey. The guidance I received helped me prepare for the different formalities and move forward with confidence. I am excited to begin my BBA in International Business Management at Karelia University of Applied Sciences."
  },
]

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.studyinfinland.in/",
        "name": "Study in Finland Centre",
        "url": "https://www.studyinfinland.in/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.studyinfinland.in/images/logos/logo.png"
        }
      },
      {
        "@type": "WebPage",
        "@id":
          "https://www.studyinfinland.in/student-ambassadors/",
        "url":
          "https://www.studyinfinland.in/student-ambassadors/",
        "name": "Indian Students in Finland: Student Success Stories & Experiences",
        "description":
          "Explore inspiring experiences of Indian students in Finland. Discover their university journeys, courses, admission experiences and student life with expert guidance."
      },
          {
      "@type": "BreadcrumbList",
      "@id":
        "https://www.studyinfinland.in/student-ambassadors/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.studyinfinland.in/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Student Ambassadors",
          item: "https://www.studyinfinland.in/student-ambassadors/",
        },
      ],
    },
    ]
  };

  return (
    <>
     <Breadcrumb heading="Our Students' Experiences: Life and Study in Finland"/>
     <section className='max-w-6xl mx-auto'>
       <div className='py-10 px-5'>
        <div className="grid grid-cols-1 gap-5 lg:gap-8">
        {students.map((student, index) => {
            return (
            <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-[#048D4E]/10 bg-white shadow-lg transition-all duration-500"
            >
                <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 md:p-7 lg:grid-cols-[200px_1fr] xl:grid-cols-[220px_1fr]">
                <div className="relative mx-auto w-full max-w-55">
                    <div className="absolute -left-3 -top-3 h-full w-full rounded-2xl bg-[#048D4E]/10 transition-all duration-500 group-hover:translate-x-2 group-hover:translate-y-2" />
                    <Image
                    className="relative z-10 h-70 sm:h-80 w-full rounded-2xl border-4 border-white object-cover shadow-xl"
                    height={360}
                    width={220}
                    src={student.img_url}
                    alt={student.name}
                    />
                    <div className="absolute bottom-4 left-4 z-20 rounded-full bg-secondary px-3 py-1 text-xs sm:text-sm font-semibold text-black shadow-md">
                    Student Ambassador
                    </div>
                </div>
                <div className="flex flex-col justify-center text-center lg:text-left">
                    <div className="mb-2 text-5xl sm:text-6xl leading-none text-dark/15">
                    ”
                    </div>
                    <h2 className="font-aino text-2xl font-bold text-primary sm:text-3xl">
                    {student.name}
                    </h2>
                    <h4 className="mt-2 font-roboto text-sm sm:text-base font-medium leading-relaxed text-tertiary">
                    {student.university}
                    </h4>
                    <div className="mt-3">
                    <h6 className="inline-block rounded-full bg-dark/10 px-4 py-1 text-xs sm:text-sm font-semibold text-primary-dark">
                        {student.course}
                    </h6>
                    </div>
                    <p className="mt-5 border-l-4 border-secondary pl-4 sm:pl-5 text-sm sm:text-[15px] leading-7 sm:leading-8 text-gray-700 italic">
                    “{student.testimonial}”
                    </p>
                    <div className="mt-5 flex items-center justify-center gap-2 lg:justify-start">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span className="h-2 w-2 rounded-full bg-secondary" />
                    <span className="h-2 w-2 rounded-full bg-tertiary" />
                    </div>
                </div>
                </div>
            </div>
            );
        })}
        </div>
       </div>
       <div className="flex justify-end items-end">
          <Link href="/blogs" className="text-blue-500 font-roboto hover:underline">Read blogs<FaArrowRightLong className="inline-block"/></Link>
       </div>
     </section>
     <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData),
        }}
      />
    </>
  )
}

export default page