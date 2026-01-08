import amazonExpressPay from "@/assets/svgs/americanExpressPay.svg";
import googlePay from "@/assets/svgs/applePay.svg";
import appStore from "@/assets/svgs/appStore.svg";
import client1 from "@/assets/svgs/client1.svg";
import client2 from "@/assets/svgs/client2.svg";
import client3 from "@/assets/svgs/client3.svg";
import client4 from "@/assets/svgs/client4.svg";
import client5 from "@/assets/svgs/client5.svg";
import client6 from "@/assets/svgs/client6.svg";
import clock from "@/assets/svgs/clock.svg";
import earth from "@/assets/svgs/earth.svg";
import applePay from "@/assets/svgs/googlePay.svg";
import masterPay from "@/assets/svgs/masterPay.svg";
import playStore from "@/assets/svgs/playStore.svg";
import sim from "@/assets/svgs/sim.svg";
import trophy from "@/assets/svgs/trophy.svg";
import visaPay from "@/assets/svgs/visaPay.svg";
import FooterLink from "@/components/ui/links/FooterLink";
import { Badge } from "@workspace/ui/components/badge";
import {
  BriefcaseBusiness,
  Building2,
  Clock,
  CloudLightning,
  DollarSign,
  Facebook,
  Factory,
  Gift,
  Globe,
  HandHeart,
  Handshake,
  Headphones,
  Headset,
  Info,
  Instagram,
  LayoutGrid,
  Leaf,
  LineChartIcon,
  Linkedin,
  List,
  Lock,
  MapPin,
  Phone,
  PhoneIncoming,
  Plane,
  RadioTower,
  Rocket,
  ShieldCheckIcon,
  Signal,
  Smile,
  Tags,
  Twitter,
  UserRound,
  Wifi,
  Wrench,
  Zap,
} from "lucide-react";

export const eSimFeaturesData = [
  {
    title: "Local Rates Everywhere",
    body: "End roaming charges with high-speed 4G/5G data",
    imgSrc: earth,
  },
  {
    title: "Plug - Get Online",
    body: "Data that Travels With You-and-Play Simplicity",
    imgSrc: clock,
  },
  {
    title: "Buy online - Scan the QR",
    body: "Paris to Prague to Porto without switching SIMs",
    imgSrc: trophy,
  },
  {
    title: "Support That Doesn’t Sleep",
    body: "Need help at 2 AM? We’re awake",
    imgSrc: sim,
  },
];

export const whyeSimCardsData = [
  {
    icon: <Handshake size={28} />,
    title: "Travel Light, Stay Connected",
    body: "No lengthy form and no document verification. Just pure digital freedom with 3-step activation. All you need is an email to receive the QR code.",
  },
  {
    icon: <Factory size={28} />,
    title: "Your Data Passport",
    body: "Instant coverage in 200+ countries, including Local, Regional, and Global eSIM Plans. Get online in seconds by sitting on your home couch or arriving at an international airport.",
  },
  {
    icon: <RadioTower size={28} />,
    title: "Budget-Friendly, Borderless",
    body: "No more holes in the pocket, because there are no sudden charges. Pay as you go with Local rates, fair prices, and full transparency. Roam the World with peace!",
  },
  {
    icon: <UserRound size={28} />,
    title: "Tether & Hotspot ",
    body: "No restrictions or data throttling for you. Tether your laptop or hotspot other devices without stress. Yaalo keeps things straight without interruption in connectivity.",
  },
  {
    icon: <Smile size={28} />,
    title: "Eco-friendly & Clean Tech",
    body: "People care for their planet, and Yaalo makes sure you go green. So, no more plastic waste from physical SIM cards. Stress-free purchasing and usage.",
  },
  {
    icon: <LayoutGrid size={28} />,
    title: "The Yaalo App (iOS & Android)",
    body: "Track usage, top-up anywhere, switch plans on the fly. Travel-tech made it easy with the Yaalo App Dashboard. Available on Apple and Google Play Stores!",
  },
];

export const esimPageFeatureData = [
  {
    title: "Built on Trust and Security",
    icon: <Lock className="h-10 w-10" />,
    body: "Every Yaalo eSIM is encrypted end-to-end. Your data is fully secured without any risks. Just safe, private connectivity that lets you browse, stream, and share freely.",
  },
  {
    title: "Transparent Pricing",
    icon: <Tags className="h-10 w-10" />,
    body: "Forget confusing and high roaming fees, sometimes hidden charges. Yaalo gives you prepaid eSIM plans with clear rates. Choose fixed data packs to unlimited plans and pay only for what you use.",
  },
  {
    title: "Instant Setup, Zero Effort",
    icon: <HandHeart className="h-10 w-10" />,
    body: "Buy, scan, and go live within minutes, without any hassle of finding counters at the airport, verifying documents, and paying for plastic. Just pure connectivity on your fingertips.",
  },
  {
    title: "One eSIM for the Entire Journey",
    icon: <Globe className="h-10 w-10" />,
    body: "Multiple countries' visits or a whole region, even an entire world tour plan. Yaalo eSIM for local, regional, and global journeys is your one-stop solution. Buy high-speed 4G/5G Internet without a single SIM swap. ",
  },
  {
    title: "Tailored for Modern Travellers",
    icon: <Gift className="h-10 w-10" />,
    body: "Many types of travellers, so are the Yaalo eSIM plans. For every digital nomad, business leaders, students, workers, and even corporate sectors, Yaalo has an eSIM plan for all. ",
  },
  {
    title: "Always-on Human Support",
    icon: <Headphones className="h-10 w-10" />,
    body: "Our support team never sleeps. Day or night, you’ll reach real people who speak your language and solve problems fast, not bots.",
  },
];

export const regionalPageFeaturesData = [
  {
    icon: <Globe className="h-10 w-10" />,
    title: "Stay Connected Across Borders",
    body: "No SIM slots hassle and no connectivity lost prompts. With Yaalo Regional eSIM, you get seamless coverage across multiple countries in one region, from Europe’s cities to Asia’s islands. Your data moves with you, wherever you go.",
  },
  {
    icon: <DollarSign className="h-10 w-10" />,
    title: "Travel-Ready, Budget-Friendly",
    body: "Stay online without draining your wallet. Yaalo offers regional eSIM plans that keep costs clear and fair. No nightmares of roaming fees or hidden extras. Just pay for what you need and enjoy fast data on the go.",
  },
  {
    icon: <Signal className="h-10 w-10" />,
    title: "High-Speed 4G & 5G Internet",
    body: "Stream, work, and share in real time. Yaalo’s Regional eSIM connects you to leading local networks for reliable 4G and 5G speeds. Tour multiple countries in the same region without any data loss or connecting to unsecure Wifi.",
  },
  {
    icon: <Plane className="h-10 w-10" />,
    title: "One eSIM for the Whole Region",
    body: "Travelling to European region’s multiple countries? No problem! With the Europe Regional Yaalo eSIM, enjoy seamless connectivity across all 50 countries with one eSIM. With Yaalo, possibilities are alive!",
  },
  {
    icon: <List className="h-10 w-10" />,
    title: "Flexible Plans for Every Trip",
    body: "Short getaway or month-long tour? Yaalo lets you choose the data and duration that fit your travel style. Plans range from 1GB to 100GB to Unlimited and last 3 to 30 days, with options of choosing between Data-only or Data+Voice+SMS plans.",
  },
  {
    icon: <Zap className="h-10 w-10" />,
    title: "Setup Takes Minutes",
    body: "Standing in queues and verification of documents is now past. Just tap, scan, and you’re live. Activate your Yaalo Regional eSIM instantly through the Yaalo website or App (available on iOS and Android) and get connected before you even unpack your bag.",
  },
];

export const globalFeatureData = [
  {
    title: "Secure Connections You Can Trust",
    icon: <Lock className="h-10 w-10" />,
    body: "Stay connected anywhere without compromising your data. Yaalo Global eSIM uses advanced encryption and trusted network partnerships to provide you with private and secure connectivity across continents.",
  },
  {
    title: "Quick & Easy Setup",
    icon: <Wrench className="h-10 w-10" />,
    body: "Gone are the days of juggling with SIM cards. With Yaalo travel eSIMs, you are set and online in minutes. Your global eSIM will be activated before you take the second sip of coffee. Value time, convenience, and reliability.",
  },
  {
    title: "Lightning Fast Internet Worldwide",
    icon: <CloudLightning className="h-10 w-10" />,
    body: "Experience seamless internet on your Global venture. Yaalo partners with top-tier carriers in 200+ countries to deliver high-speed data and smooth roaming performance. Stream, navigate, and stay in touch without interruptions.",
  },
  {
    title: "Flexible Data Plans for Every Traveler",
    icon: <LineChartIcon className="h-10 w-10" />,
    body: "Digital nomad, business traveler, or backpacker, Yaalo offers flexible eSIM data plans to match your travel style. Choose daily, weekly, or monthly global eSIM packages. Download the Yaalo App to get full control.",
  },
  {
    title: "Instant Activation",
    icon: <Rocket className="h-10 w-10" />,
    body: "Yaalo eSIMs for International travel activate instantly. Purchase, scan the QR code, and get online. It’s built for spontaneous trips, layovers, and last-minute adventures, because travel shouldn’t wait.",
  },
  {
    title: "Privacy Protection",
    icon: <ShieldCheckIcon className="h-10 w-10" />,
    body: "Keep your personal information private while traveling abroad. Yaalo Global eSIM doesn’t require physical registration with local providers, reducing the risk of SIM fraud or identity exposure. You control your data that is always secure & always private.",
  },
];

export const aboutUsFeatures = [
  {
    title: "Good for You, Kind to the Planet",
    body: "We believe in smarter travel that doesn’t cost the Earth. By removing plastic SIMs and packaging waste, Yaalo reduces your carbon footprint. It's proof that modern tech can still be mindful.",
    icon: <Headphones className="h-10 w-10" />,
  },
  {
    title: "Simple by Design",
    body: "Forget stores and sign-ups. With Yaalo, buying and activating your eSIM takes less time than ordering a coffee. Yaalo App (iOS, Android) is a more convenient version of our remarkable services.",
    icon: <Leaf className="h-10 w-10" />,
  },
  {
    title: "Connected From Corner to Corner",
    body: "Travelers can be anywhere, but connectivity is essential wherever they go. Yaalo ensures high-speed 2G/3G/4G/5G coverage in more than 200 destinations. Select from Local, Regional, or Global plans.",
    icon: <Wifi className="h-10 w-10" />,
  },
];

export const getCardsData = (countryName: string) => [
  {
    icon: <Handshake className="h-10 w-10" />,
    title: "Connect in an Instant",
    body: `Skip the SIM card lines and paperwork. With Yaalo eSIM, you can get connected in ${countryName} within minutes. Just scan your QR code, activate your plan, and start browsing. Zero Physical Activity!`,
  },
  {
    icon: <Plane className="h-10 w-10" />,
    title: "Received in Mail Instantly",
    body: `No waiting, no shipping delays. Once you buy a plan, your eSIM QR code arrives instantly via email, so you can set it up before you even arrive in ${countryName}. Yaalo focuses on perfection for locals & Travellers.`,
  },
  {
    icon: <Clock className="h-10 w-10" />,
    title: "Designed for Travellers and Locals",
    body: `Exploring ${countryName} for a short trip or staying longer for work, Yaalo eSIM keeps you online with high-speed data without any roaming or sudden charges. It’s travel-friendly, affordable, and built for everyday use.`,
  },
  {
    icon: <PhoneIncoming className="h-10 w-10" />,
    title: "Keep Your Primary Number Active",
    body: `Stay reachable on your main SIM while using Yaalo eSIM for data in ${countryName}. eSIM-compatible devices with Dual SIM support let you switch between personal calls and local data without missing anything important.`,
  },
  {
    icon: <DollarSign className="h-10 w-10" />,
    title: "Flexible Plans That Match ",
    body: `From short-term data packs to long-stay options, Yaalo offers flexible plans for every traveler. Transparent pricing, no hidden fees. Just the data you need, when you need it.`,
  },
  {
    icon: <Headset className="h-10 w-10" />,
    title: "Expert Support, Anytime",
    body: `If you ever need help, Yaalo’s 24/7 support team is always a message away. Get quick assistance through chat, email, or WhatsApp from human experts who care about your experience.`,
  },
];

export const homeReviews = [
  {
    name: "Maya, UK",
    username: "maya_travels",
    date: "Aug 23, 2023",
    review:
      "Set up took 30 seconds at Heathrow without any paperwork or hefty fee. The best travel hack ever.",
    store: appStore,
    imgSrc: client1,
    rating: 4,
  },
  {
    name: "Luca, Italy",
    username: "luca_explorer",
    date: "Sep 25, 2023",
    review:
      "Used Yaalo eSIM from Rome to Berlin. Never lost signal once. Quick top-up from the app",
    imgSrc: client2,
    store: playStore,
    rating: 5,
  },
  {
    name: "Ravi, India",
    username: "ravi_wanders",
    date: "Sep 23, 2023",
    title: "Convenience",
    review:
      "Way cheaper than roaming. I reach out for support and they response in under one minute.",
    imgSrc: client4,
    store: appStore,
    rating: 5,
  },
  {
    name: "Clara, Spain",
    username: "clara_journey",
    date: "Aug 23, 2023",
    review:
      "Downloaded on my flight to New York. When I landed, I was receiving whatsapp messages when I turned off aeroplane mode.",
    imgSrc: client6,
    store: appStore,
    rating: 5,
  },

  {
    name: "Frank, Argentina",
    username: "franky",
    date: "Jun 09, 2023",
    review:
      "Roamed across three countries without touching my settings. Smoothest travel experience ever.",
    imgSrc: client5,
    store: appStore,
    rating: 5,
  },
  {
    name: " Chad, USA",
    username: "chad_claer",
    date: "May 17, 2023",
    review:
      "Downloaded the eSIM in minutes and stayed connected everywhere. Made my whole trip feel lighter.",
    imgSrc: client3,
    store: appStore,
    rating: 5,
  },
];

export const regionalReviews = [
  {
    name: "Liam Thomas",
    username: "liam_northamerica",
    date: "Sep 25, 2023",
    title: "Recommended",
    review:
      "I consider myself the most difficult person to make happy. But Yaalo has done a great job. My job makes me travel across North America, now at least my connection headache is taken care of. Recommended.",
    store: appStore,
    imgSrc: client1,
    rating: 5,
  },
  {
    name: "Marie Dubois",
    username: "marie_d_travel",
    date: "Sep 23, 2023",
    title: "Cooperative Support",
    review:
      "I have been using Yaalo for the last few months, but I love their customer support, which made me write this review. I got stuck while adding a new data plan to my eSIM, their support team was really cooperative and resolved it.",
    store: playStore,
    imgSrc: client2,
    rating: 5,
  },
  {
    name: "Ethan Kim",
    username: "ethan_k_global",
    date: "Aug 23, 2023",
    title: "Saved Plenty",
    review:
      "Changing my residence between Australia and Fiji. Connectivity always has been an issue for me. Changing SIM cards and data plans takes some time and money. Yaalo has saved plenty of that. Would keep using it.",
    store: appStore,
    imgSrc: client3,
    rating: 5,
  },
  {
    name: "Sarah Jones",
    username: "sarah_downunder",
    date: "Jun 09, 2023",
    title: "Affordability",
    review:
      "I travelled the whole African Region with Yaalo’s Regional eSIM for Africa and it didn’t drop the signals for a second. And for around $34, it lasted the whole month enough for my routine office work. If you’re looking for a good connection with affordable rates, I recommend Yaalo.",
    store: playStore,
    imgSrc: client4,
    rating: 5,
  },
  {
    name: "Alex Chen",
    username: "alex_c_africa",
    date: "May 17, 2023",
    title: "Reliable eSIM Connection",
    review:
      "In Asia, I used to struggle to get a reliable eSIM connection, but that didn’t bother me half of the way. I tried Yaalo during my visit to Japan, It made my experience worry-free. I usually don’t write reviews but Yaalo was worth it. Thanks for the services.",
    store: appStore,
    imgSrc: client5,
    rating: 5,
  },
  {
    name: "Ava Rodriguez",
    username: "ava_in_europe",
    date: "Aug 23, 2023",
    title: "Affordable eSIM Plans",
    review:
      "Living in Europe means a constant struggle to get affordable eSIM plans. Getting 20GB of data in just 21£ for a month was a gift for me. On top, their app is user-friendly and has an easy-to-use interface. Loved it.",
    store: playStore,
    imgSrc: client6,
    rating: 5,
  },
];

export const footerLinksData = {
  supportLinks: [
    {
      href: "",
      children: (
        <>
          <Building2 className="h-6 w-6" />
          <p className="text-base">Yaalo LLC</p>
        </>
      ),
    },

    // {
    //   href: "https://api.whatsapp.com/send/?phone=14437462273&text&type=phone_number&app_absent=0",
    //   children: (
    //     <>
    //       <Phone className="h-6 w-6" />
    //       <p className="text-body-base"> +1 (443) 746 – 2273</p>
    //     </>
    //   ),
    // },
    {
      href: "mailto:support@yaalo.com",
      children: (
        <>
          <Info className="h-6 w-6" />
          <div className="flex items-center gap-1 text-body-base">
            <p>support@yaalo.com</p>
            <Badge className="bg-primary">General</Badge>
          </div>
        </>
      ),
    },
    {
      href: "mailto:tickets@yaalo.com",
      children: (
        <>
          <Headset className="h-6 w-6" />
          <div className="flex items-center gap-1 text-body-base">
            <p>tickets@yaalo.com</p>
            <Badge className="bg-primary">Support</Badge>
          </div>
        </>
      ),
    },
    {
      href: "mailto:sales@yaalo.com",
      children: (
        <>
          <BriefcaseBusiness className="h-6 w-6" />
          <div className="flex items-center gap-1 text-body-base">
            <p>sales@yaalo.com</p>
            <Badge className="bg-primary">Business</Badge>
          </div>
        </>
      ),
    },
    {
      href: "",
      children: (
        <>
          <MapPin className="h-6 w-6 shrink-0" />
          <p className="text-body-base">
            250 S. Ronald Reagan Blvd., #106, Longwood, FL 32750
          </p>
        </>
      ),
    },
  ],

  socialLinks: [
    {
      href: "https://x.com/yaaloesim?t=HT59fkFyGuC9ohNlHuMbeg&s=09",
      children: <Twitter className="h-6 w-6" />,
    },
    {
      href: "https://www.instagram.com/yaaloesim?igsh=OWJ0dnlhOWhqM3Jj",
      children: <Instagram className="h-6 w-6" />,
    },
    {
      href: "https://www.facebook.com/share/1HYQa8JHwk/",
      children: <Facebook className="h-6 w-6" />,
    },
    {
      href: "https://www.linkedin.com/company/yaaloesim/",
      children: <Linkedin className="h-6 w-6" />,
    },
    {
      href: "https://www.pinterest.com/Yaaloesim",
      children: <Pinterest className="h-6 w-6" />,
    },
  ],

  popularDestinationsLinks: [
    {
      href: "/esim-united-states",
      label: "United States",
    },
    {
      href: "/esim-canada",
      label: "Canada",
    },
    {
      href: "/esim-united-kingdom",
      label: "United Kingdom",
    },
    {
      href: "/esim-japan",
      label: "Japan",
    },
    {
      href: "/esim-indonesia",
      label: "Indonesia",
    },
    {
      href: "/esim-italy",
      label: "Italy",
    },
    {
      href: "/esim-turkey",
      label: "Turkey",
    },
    {
      href: "/esim-france",
      label: "France",
    },
    {
      href: "/esim-spain",
      label: "Spain",
    },
  ],

  pageLinks: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "About Us",
      href: "/about-us",
    },
    {
      label: "Buy eSIM",
      href: "/destinations/",
    },

    {
      label: "Blog",
      href: "/blog",
    },
  ],

  otherLinks: [
    {
      label: "eSIM Compatible Phones",
      href: "/esim-compatible-devices/",
    },
    {
      label: "FAQs",
      href: "/faq/",
    },
    // {
    //   label: "Help Center",
    //   href: "/help-center/",
    // },

    // {
    //   label: "What is an eSIM",
    //   href: "/blog/info/what-is-esim/",
    // },
  ],

  paymentMethods: [
    {
      name: "Google Pay",
      imgSrc: googlePay,
    },
    {
      name: "Apple Pay",
      imgSrc: applePay,
    },
    {
      name: "Amazon Express Pay",
      imgSrc: amazonExpressPay,
    },
    {
      name: "Visa Card Pay",
      imgSrc: visaPay,
    },
    {
      name: "Master Card Pay",
      imgSrc: masterPay,
    },
  ],

  policyLinks: [
    {
      label: "Terms of Service ",
      href: "/terms-of-service/",
    },
    {
      label: "Privacy Policy",
      href: "/privacy-policy",
    },
    {
      label: "Refund Policy",
      href: "/refund-policy",
    },
  ],
};

function Pinterest({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M8.5 22c.6-2.3 1.2-4.5 1.6-6.2-.4-.8-.6-1.7-.6-2.7 0-2.5 1.5-4.4 3.7-4.4 1.7 0 2.7 1 2.7 2.5 0 1.7-1 4.3-1.5 6.6-.3 1.2.6 2.2 1.8 2.2 2.2 0 4.3-2.3 4.3-6 0-3.8-2.9-6.4-7-6.4-4.7 0-7.5 3.3-7.5 7 0 1.6.6 3.1 1.7 4 .2.2.3.5.2.8l-.6 2.5c-.1.5-.6.8-1.1.6-3.1-1.3-5.1-4.6-5.1-8.2C1 6.3 5.1 2 11.8 2c6 0 11.2 4.3 11.2 10.3 0 6.4-4.4 9.7-9.1 9.7-1.8 0-3.5-.8-4.4-2z" />
    </svg>
  );
}

export const schemaMarkup = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://yaalo.com/destinations/",
      url: "https://yaalo.com/destinations/",
      name: "Buy eSIM for Travel | Global, Regional, Data & Voice Plans",
      description:
        "Explore international eSIMs for 200+ countries and regions. Instant activation, secure connections, affordable travel eSIM plans from Yaalo.",
      isPartOf: { "@id": "https://yaalo.com/#website" },
      about: { "@id": "https://yaalo.com/#organization" },
      breadcrumb: { "@id": "https://yaalo.com/esim/#breadcrumb" },
      mainEntity: { "@id": "https://yaalo.com/esim/#catalog" },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://yaalo.com/destinations/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://yaalo.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "eSIM Plans",
          item: "https://yaalo.com/destinations/",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://yaalo.com/#website",
      url: "https://yaalo.com/",
      name: "Yaalo",
      description:
        "Yaalo | Local, Regional, and Global eSIM Plans for International Travel.",
      publisher: { "@id": "https://yaalo.com/#organization" },
      alternateName: "Yaalo LLC",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://yaalo.com/?s={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
      inLanguage: "en",
    },
    {
      "@type": "Organization",
      "@id": "https://yaalo.com/#organization",
      name: "Yaalo",
      legalName: "Yaalo LLC",
      url: "https://yaalo.com/",
      logo: {
        "@type": "ImageObject",
        "@id": "https://yaalo.com/#/schema/logo/image/",
        url: "https://yaalo.com/images/logo-1x1-new.png",
        contentUrl: "https://yaalo.com/images/logo-1x1-new.png",
        caption: "Yaalo Logo - Stay connected everywhere.",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Customer Support",
        email: "support@yaalo.com",
      },
      address: {
        "@type": "PostalAddress",
        addressCountry: "US",
        postalCode: "32750",
        streetAddress: "250 S. Ronald Reagan Blvd., #106, Longwood, FL",
      },
      foundingDate: "2021",
      founders: [
        { "@type": "Person", name: "Muhammad Hammad" },
        { "@type": "Person", name: "Faseih Saad" },
      ],
      sameAs: [
        "https://www.youtube.com/@yaaloofficial",
        "https://twitter.com/yaaloApp",
        "https://www.linkedin.com/company/yaalo",
        "https://www.instagram.com/yaalo.official",
        "https://www.facebook.com/yaalocom",
      ],
    },
    {
      "@type": "OfferCatalog",
      "@id": "https://yaalo.com/esim/#catalog",
      name: "eSIM Categories",
      url: "https://yaalo.com/esim/",
      numberOfItems: 5,
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Global eSIM Plans",
          itemListElement: [
            {
              "@type": "Product",
              "@id": "https://yaalo.com/esim/global/#product",
              name: "Global eSIM",
              image: "https://yaalo.com/landing/countries_images/global.jpg",
              url: "https://yaalo.com/esim/global/",
              description:
                "Global eSIM covering 100+ countries with seamless 4G/5G connectivity.",
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: "5.23",
                availability: "https://schema.org/InStock",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Regional eSIM Plans",
          itemListElement: [
            {
              "@type": "Product",
              "@id": "https://yaalo.com/esim/europe/#product",
              name: "Europe eSIM",
              image: "https://yaalo.com/landing/continents_images/eu.jpg",
              url: "https://yaalo.com/esim/europe/",
              description:
                "One eSIM for 30+ European countries with high-speed internet access.",
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: "2.54",
                availability: "https://schema.org/InStock",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Country-Specific eSIM Plans",
          itemListElement: [
            {
              "@type": "Product",
              "@id": "https://yaalo.com/esim/united-states/#product",
              name: "United States eSIM",
              image: "https://yaalo.com/landing/countries_images/us.jpg",
              url: "https://yaalo.com/esim/united-states/",
              description:
                "Stay connected across the USA with high-speed LTE eSIM data plans.",
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: "2.71",
                availability: "https://schema.org/InStock",
              },
            },
            {
              "@type": "Product",
              "@id": "https://yaalo.com/esim/united-kingdom/#product",
              name: "United Kingdom eSIM",
              image: "https://yaalo.com/landing/countries_images/gb.jpg",
              url: "https://yaalo.com/esim/united-kingdom/",
              description:
                "Reliable eSIM plan for visitors traveling to the United Kingdom.",
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: "2.12",
                availability: "https://schema.org/InStock",
              },
            },
          ],
        },

        {
          "@type": "OfferCatalog",
          name: "Voice + Data eSIM Plans",
          itemListElement: [
            {
              "@type": "Product",
              "@id": "https://yaalo.com/esim/global-voice-data/#product",
              name: "Global Voice + Data eSIM",
              image: "https://yaalo.com/landing/countries_images/global.jpg",
              url: "https://yaalo.com/esim/global-voice-data/",
              description:
                "Complete voice and data eSIM coverage for travelers visiting multiple countries worldwide.",
              offers: {
                "@type": "Offer",
                priceCurrency: "USD",
                price: "34.29",
                availability: "https://schema.org/InStock",
              },
            },
          ],
        },
      ],
    },
  ],
};
