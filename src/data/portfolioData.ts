export interface TechItem {
  name: string;
  icon: string;
}

export interface TechCategory {
  title: string;
  description: string;
  items: TechItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
}

export interface PortfolioData {
  personal: {
    firstName: string;
    fullName: string;
    alias: string;
    roles: string[];
    bio: string;
    cvUrl: string;
    image?: string;
    heroImage: string;
    aboutImage: string;
    about: {
      whoAmI: string;
      approach: string;
    };
    details: {
      placeOfBirth: string;
      phone: string;
      gpa: string;
      email: string;
      education: string;
    };
    socials: {
      github: string;
      email: string;
      whatsapp: string;
      linkedin: string;
      instagram: string;
      tiktok: string;
    };
    location: {
      title: string;
      city: string;
      embedUrl: string;
    };
  };
  marqueeTexts: string[];
  experiences: ExperienceItem[];
  techCategories: TechCategory[];
  certificates: CertificateItem[];
  projects: ProjectItem[];
}

export const portfolioData: PortfolioData = {
  personal: {
    firstName: "Faiz",
    fullName: "Faiz Azzam Alfareza",
    alias: "Alfareza",
    roles: [
      "Full Stack Web Developer",
      "Software Developer",
      "Node.js & React Specialist",
    ],
    bio: "Hi! I love coding and experimenting with new ideas. For me, every line of code is a way to bring something useful and cool to the digital world.",
    cvUrl: "#",
    heroImage: "/images/profile.jpg",
    aboutImage: "/images/hero.jpeg",
    about: {
      whoAmI: "I am a Full Stack Developer experienced in designing and developing web applications using Node.js, Express.js, Laravel, React, Next.js, TypeScript, Prisma, and MySQL. I am skilled in building REST APIs, integrating third-party services, and developing automation systems.",
      approach: "I am committed to delivering efficient, maintainable, and scalable solutions through software development best practices.",
    },
    details: {
      placeOfBirth: "Magelang, Indonesia",
      phone: "+62 877-7750-5878",
      gpa: "Masih Maba",
      email: "faiz.azzam82@gmail.com",
      education: "Universitas Pamulang",
    },
    socials: {
      github: "?", //Blm boleh spill github ygy
      email: "https://mail.google.com/mail/?view=cm&fs=1&to=faiz.azzam82@gmail.com&su=Diskusi%20Proyek%20Web",
      whatsapp: "https://wa.me/6287777505878",
      linkedin: "?", // Blm buat linkedin
      instagram: "https://instagram.com/azeraf_al",
      tiktok: "https://tiktok.com/@Farezadesu",
    },
    location: {
      title: "📍 Kelapa Dua",
      city: "Karawaci",
      embedUrl: "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d247.8889124794334!2d106.62296695418434!3d-6.234361194030857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sid!2sid!4v1790066834003!5m2!1sid!2sid",
    },
  },
  marqueeTexts: [
    "Hello I'm Faiz",
    "Fullstack Web Developer",
    "Software Developer",
  ],
  experiences: [
    {
      period: "2025 - PRESENT",
      role: "Full Stack Web Developer",
      company: "Freelance",
      description: "Engineered and deployed custom responsive web applications for multiple clients using modern full-stack frameworks. Led technical discovery sessions to translate business requirements into functional architecture, and implemented end-to-end development practices optimizing performance and scalability across Linux servers.",
    },
    {
      period: "2023 - 2024",
      role: "IT & Web Developer Intern",
      company: "Aether DevStudio",
      description: "Served as an operator for the CTRL-Z event, ensuring smooth technical execution. Developed a web-based application for the organization using React.",
    },
    {
      period: "2022 - 2023",
      role: "Photography, Videography & Web Developer Intern",
      company: "Eksotika Visual",
      description: "Operated professional camera equipment for campus broadcasting and media production. Developed a custom web platform for EKSOTIKA VISUAL using React.js for the frontend, alongside Bun and Prisma ORM for the backend.",
    },
    {
      period: "2022 - PRESENT",
      role: "Member",
      company: "IMPHNEN",
      description: "Work lazily, deliver satisfactorily. Actively engaging in community discussions on programming concepts, developer productivity, and modern web technologies.",
    },
    {
      period: "2025 - PRESENT",
      role: "Workshop",
      company: "Google Developer Groups",
      description: "Maintained digital broadcasting infrastructure and IT operation systems to ensure uninterrupted media production. Resolved technical hardware and network troubleshooting tasks to minimize system downtime during live broadcasts.",
    },
  ],
  techCategories: [
    {
      title: "Frontend",
      description: "Frameworks and libraries for building interactive user interfaces.",
      items: [
        { name: "React", icon: "/icons/react.svg" },
        { name: "Next.js", icon: "/icons/nextjs.svg" },
        { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg" },
        { name: "HTML", icon: "/icons/html.svg" },
        { name: "CSS", icon: "/icons/css.svg" },
        { name: "Framer Motion", icon: "/icons/framermotion.svg" },
      ],
    },
    {
      title: "Backend",
      description: "Server-side technologies and frameworks.",
      items: [
        { name: "Node.js", icon: "/icons/nodejs.svg" },
        { name: "Express", icon: "/icons/express.svg" },
        { name: "Go", icon: "/icons/go.svg" },
        { name: "Fiber", icon: "/icons/fiber.svg" },
        { name: "Laravel", icon: "/icons/laravel.svg" },
      ],
    },
    {
      title: "Databases & ORM",
      description: "Database management systems and Object-Relational Mappers.",
      items: [
        { name: "MySQL", icon: "/icons/mysql.svg" },
        { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
        { name: "MongoDB", icon: "/icons/mongodb.svg" },
        { name: "Prisma ORM", icon: "/icons/prisma.svg" },
      ],
    },
    {
      title: "Tools & Infrastructure",
      description: "Development tools, version control, and deployment.",
      items: [
        { name: "Git", icon: "/icons/git.svg" },
        { name: "GitHub", icon: "/icons/github.svg" },
        { name: "Docker", icon: "/icons/docker.svg" },
        { name: "Linux", icon: "/icons/linux.svg" },
        { name: "Nginx", icon: "/icons/nginx.svg" },
        { name: "Postman", icon: "/icons/postman.svg" },
      ],
    },
  ],
  // =========================================================================
  // SERTIFIKASI & LISENSI (CERTIFICATES)
  // -------------------------------------------------------------------------
  // CARA MENAMBAHKAN FOTO SERTIFIKAT BARU:
  // 1. Simpan file foto sertifikat Anda (JPG/PNG/WebP/SVG) ke folder:
  //    public/certificates/ (misal: cert-4.png atau my-aws-cert.jpg)
  // 2. Duplikasi salah satu template di bawah dan tambahkan ke dalam array `certificates`:
  //    {
  //      id: "cert-4",
  //      title: "Nama Sertifikat Anda",
  //      issuer: "Penerbit (misal: AWS, Google, Dicoding)",
  //      issueDate: "2024",
  //      image: "/certificates/cert-4.png", // Path gambar dari folder public
  //      credentialId: "KODE-SERTIFIKAT-ANDA", // (Opsional)
  //      credentialUrl: "https://link-verifikasi-sertifikat.com", // (Opsional)
  //    },
  // =========================================================================
  certificates: [
    {
      id: "cert-1",
      title: "Juara Vibe Coding",
      issuer: "Google Cloud",
      issueDate: "2026",
      image: "/certificates/cert-1.jpeg",
      credentialId: "Private",
      credentialUrl: "?",
    },
    {
      id: "cert-2",
      title: "Sertifikat Kompetisi Kemalasan",
      issuer: "IMPHNEN",
      issueDate: "2026",
      image: "/certificates/cert-2.jpeg",
      credentialId: "Private",
      credentialUrl: "https://www.facebook.com/groups/1032515944638255/",
    },
    {
      id: "cert-3",
      title: "Cloud Digital Leader",
      issuer: "Google Cloud ID",
      issueDate: "2026",
      image: "/certificates/cert-3.jpeg",
      credentialId: "Private",
      credentialUrl: "https://www.freecodecamp.org",
    },
    /* CONTOH UNTUK MENAMBAH SERTIFIKAT KE-4 (Tinggal hilangkan tanda komentar):
    {
      id: "cert-4",
      title: "Cloud Computing & DevOps",
      issuer: "Google Cloud",
      issueDate: "2024",
      image: "/certificates/cert-4.jpg",
      credentialId: "GCP-DEV-9921",
      credentialUrl: "https://cloud.google.com",
    },
    */
  ],
  projects: [
    {
      id: "auravision",
      title: "AuraVision",
      description: "Website untuk mengecek emosi user dalam website berbasis Python dan Tensorflow sebagai pendeteksi muka",
      image: "/images/auravision.jpeg",
      tags: ["Python", "Tensorflow", "WebGL", "Reactjs"],
      link: "?",
      github: "?", //untuk github masih private
    },
    {
      id: "synapseui",
      title: "Synapse UI Framework",
      description: "Sebuah platform dokumentasi dan showcase untuk Synapse UI, yaitu CSS framework atau kumpulan komponen antarmuka yang dikembangkan untuk kebutuhan pengembangan web.",
      image: "/images/synapseui.jpeg",
      tags: ["Vite JS", "CSS Modules", "ReactJS"],
      link: "?",
      github: "?",
    },
    {
      id: "faizportfolio",
      title: "Faiz Portfolio",
      description: "Developed a personal portfolio website with a modern, responsive design focused on user experience to showcase profile, skills, and completed projects.",
      image: "/images/hero.jpeg",
      tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
      link: "?",
      github: "?",
    },
  ],
};
