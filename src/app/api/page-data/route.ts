import { NextResponse } from "next/server";

const developerFlowData = {
  fastSetup: {
    tags: [
      "Routing Setup",
      "Layout System",
      "Markdown Support",
      "Dark Mode",
      "Utility Styling",
      "SEO Defaults",
      "GitHub Links",
      "Custom 404 Page",
      "Deployment"
    ],
    feature: {
      icon: "/images/dev-sec/play-icon.svg",
      title: "Fast Setup",
      description:
        "Get up and running in minutes with built-in routing, layouts, SEO, and styling—all preconfigured and ready.",
    }
  },
  features: [
    {
      icon: "/images/dev-sec/build-icon.svg",
      title: "Portfolio for you",
      description: "The static website that highlights your educations, works and experience.",
    },
    {
      icon: "/images/dev-sec/mdx-icon.svg",
      title: "Blog Posts",
      description: "Create a blog to share your thoughts, ideas, and expertise with the world.",
    },
    {
      icon: "/images/dev-sec/mdx-icon.svg",
      title: "Ecommerce Store",
      description: "Build a fully functional online store with integrated payment processing.",
    },
  ]
};

const keyFeatureData = [
  {
    icon:"/images/key-feature/key-icon-2.svg",
    title:"SEO Ready",
    descp:"Includes meta tags, sitemap, and Open Graph settings to help your docs rank and preview well."
  },
  {
    icon:"/images/key-feature/key-icon-5.svg",
    title:"Monitoring & Analytics",
    descp:"Get insights into your website’s performance with built-in analytics and monitoring tools."
  },
  {
    icon:"/images/key-feature/key-icon-6.svg",
    title:"Monthly Reports",
    descp:"Give you a monthly report about your website performance, visitor behavior, and other important metrics."
  },
]

const sponsorData = [
  "/images/sponsor/sponsor-icon-3.svg",
  "/images/sponsor/sponsor-icon-4.svg",
  "/images/sponsor/sponsor-icon-5.svg",
]


export const GET = async () => {
  return NextResponse.json({
    developerFlowData,
    keyFeatureData,
    sponsorData
  });
};