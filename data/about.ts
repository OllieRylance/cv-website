// about.ts

export type DescriptionBlock =
  | {
      id: string;
      type: "paragraph";
      content: string;
    }
  | {
      id: string;
      type: "list";
      content: CustomString[];
      isHorizontal?: boolean;
    };

export interface Link {
  label: string;
  url: string;
}

export interface ImageItem {
  id: string;
  url: string;
}

export interface Title {
  id: string;
  name: string;
  links?: Link[];
  where?: string;
  description: DescriptionBlock[];
}

export interface ProfileItem {
  id: string;
  header?: string;
  establishment?: string;
  where?: string;
  links?: Link[];
  description: DescriptionBlock[];
  dates?: string;
  slug?: string;
  images?: ImageItem[];
}

export interface ProfileSection {
  id: string;
  header: string;
  items: ProfileItem[];
  title?: Title;
}

export interface CustomString {
  id: string;
  default: string;
  short?: string;
  isIndented?: boolean;
}

// Everything below is made up. Swap it for your own details.
export const PROFILE_SECTIONS: ProfileSection[] = [
  {
    id: "profile-summary",
    header: "PROFILE SUMMARY",
    title: {
      id: "sample-title",
      name: "SAM SAMPLE",
      links: [
        { label: "Website", url: "https://example.com/" },
        { label: "Email", url: "mailto:sam@example.com" }
      ],
      where: "Sampletown",
      description: [
        {
          id: "summary-main",
          type: "paragraph",
          content: "I am a made-up person who shows what this website looks like."
        }
      ]
    },
    items: []
  },
  {
    id: "education",
    header: "EDUCATION",
    items: [
      {
        id: "sample-degree",
        header: "BSc Computer Science",
        establishment: "Sample University",
        where: "Sampletown",
        description: [
          {
            id: "sample-modules",
            type: "list",
            isHorizontal: true,
            content: [
              { id: "module-algorithms", default: "Introduction to Algorithms", short: "Algorithms" },
              { id: "module-databases", default: "Databases" },
              { id: "module-graphics", default: "Computer Graphics", short: "Graphics" }
            ]
          }
        ],
        dates: "2020 to 2023"
      }
    ]
  },
  {
    id: "work-experience",
    header: "WORK EXPERIENCE",
    items: [
      {
        id: "sample-job",
        header: "Software Developer",
        establishment: "Example Ltd",
        where: "Remote",
        description: [
          {
            id: "sample-job-list",
            type: "list",
            content: [
              { id: "job-features", default: "Built new features and fixed bugs" },
              { id: "job-support", default: "Helped with" },
              { id: "job-testing", default: "Testing", isIndented: true },
              { id: "job-docs", default: "Writing guides", isIndented: true }
            ]
          }
        ],
        dates: "2023 to Present"
      }
    ]
  },
  {
    id: "projects",
    header: "PROJECTS",
    items: [
      {
        id: "portfolio-website",
        header: "Portfolio Website",
        links: [{ label: "Example link", url: "https://example.com/" }],
        description: [
          {
            id: "portfolio-website-desc",
            type: "paragraph",
            content: "Personal website built with Next.js and Tailwind CSS."
          }
        ],
        slug: "portfolio-website",
        images: [
          { id: "portfolio-img-1", url: "/images/portfolio1.png" },
          { id: "portfolio-img-2", url: "/images/portfolio2.png" }
        ]
      }
    ]
  }
];
