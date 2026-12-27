/* ============================================================
   SITE CONTENT — single source of truth.
   The Admin Dashboard edits this data (stored in localStorage
   as a demo, or served from /api/* once the backend is live).
   ============================================================ */

const DEFAULT_DATA = {
  profile: {
    name: "Kosh",
    tagline: "Protect your home, school or business with professional CCTV and security systems — supplied, installed and configured for clear video, reliable recording and remote viewing.",
    bio: "I'm a CCTV and Security Systems Specialist based in Kenya, providing dependable surveillance solutions for homes, schools and businesses. I handle camera selection, neat cabling, DVR/NVR setup, remote phone viewing, alarm systems and solar security cameras. I also develop software for clients who need connected monitoring tools, but security installation is my core service — every project is delivered with honest advice, clean workmanship and practical support.",
    photo: "assets/kosh 9.jpeg",
    skills: ["CCTV Installation","IP Cameras","Solar Security Cameras","DVR & NVR Setup","Remote Viewing","Alarm Systems","Siren Systems","School Bell Systems","Cable Management","Networking","JavaScript","Web Development"]
  },
  projects: [
    {
      id: 1,
      title: "8-Camera Home CCTV System",
      description: "A complete wired CCTV solution for a residential property, including camera placement, DVR recording, night vision setup and mobile remote viewing.",
      image: "assets/kosh 8.jpeg",
      tech: ["CCTV","DVR","Remote Viewing","Cable Installation"],
      live: "https://wa.me/254769021360?text=Hello%20Kosh%2C%20I%27m%20interested%20in%20home%20CCTV",
      github: "https://github.com/Ck-kosh"
    },
    {
      id: 2,
      title: "IP Camera Security Network",
      description: "A professionally configured IP camera and NVR network for a business, with secure recording, zoned monitoring and viewing across multiple devices.",
      image: "assets/kosh 5.jpeg",
      tech: ["IP Cameras","NVR","Networking","Remote Monitoring"],
      live: "https://wa.me/254769021360?text=Hello%20Kosh%2C%20I%27m%20interested%20in%20IP%20camera%20installation",
      github: "https://github.com/Ck-kosh"
    },
    {
      id: 3,
      title: "Solar Farm Surveillance",
      description: "A standalone solar-powered camera system for a remote farm perimeter, designed to operate without mains power and provide mobile monitoring.",
      image: "assets/kosh 6.jpeg",
      tech: ["Solar CCTV","4G Viewing","Standalone Camera","Remote Site"],
      live: "https://wa.me/254769021360?text=Hello%20Kosh%2C%20I%27m%20interested%20in%20solar%20CCTV",
      github: "https://github.com/Ck-kosh"
    },
    {
      id: 4,
      title: "Automatic School Bell System",
      description: "A complete programmed school bell installation with wired siren equipment, timers and dependable scheduling for lessons and breaks.",
      image: "assets/kosh 11.jpeg",
      tech: ["Electric Bells","Timer Control","School Siren","Scheduled Rings"],
      live: "https://wa.me/254769021360?text=Hello%20Kosh%2C%20I%27m%20interested%20in%20electric%20school%20bells",
      github: "https://github.com/Ck-kosh"
    }
  ],
  services: [
    { id:1, icon:"📹", title:"Cable CCTV Cameras", description:"Professional installation of traditional wired CCTV surveillance systems with high-quality video and secure recording." },
    { id:2, icon:"assets/kosh 5.jpeg", title:"IP Cameras", description:"Installation and configuration of network-based IP security cameras with remote viewing on your phone." },
    { id:3, icon:"assets/kosh 6.jpeg", title:"Solar Cameras", description:"Solar-powered surveillance cameras — perfect for remote areas and sites without reliable electricity." },
    { id:4, icon:"assets/kosh 4.jpeg", title:"Standalone Cameras", description:"Independent security camera systems that record to memory cards — simple, affordable and effective." },
    { id:5, icon:"🚪", title:"Gate Alarm Systems", description:"Alarm systems with bell notifications inside the house whenever someone accesses or triggers the gate." },
    { id:6, icon:"🚨", title:"Siren Cameras", description:"Security cameras equipped with built-in siren alarms that scare off intruders instantly." },
    { id:7, icon:"🔔", title:"Electric Bells for Schools", description:"Installation of reliable electric bell systems for school notifications, break times and assemblies." },
    { id:8, icon:"⏰", title:"Automatic Siren Bells with Timers", description:"Automated siren and bell systems programmed to ring according to your exact schedule." }
  ],
  gallery: [
    { id:1, image:"assets/kosh1.jpeg", title:"Outdoor Lighting & Security Perimeter", category:"cctv", desc:"Outdoor security setup with perimeter lighting and camera coverage." },
    { id:2, image:"assets/kosh 2.jpeg", title:"Professional CCTV Conduit Installation", category:"cctv", desc:"Neat cable routing and secure conduit installation for a home security system." },
    { id:3, image:"assets/kosh 10.jpeg", title:"School Electric Bell Equipment", category:"school", desc:"Bell control equipment and wiring prepared for a school installation." },
    { id:4, image:"assets/kosh 4.jpeg", title:"Camera Mounting & Alignment", category:"cctv", desc:"Camera mounting and precise alignment for reliable monitoring coverage." },
    { id:5, image:"assets/kosh 11.jpeg", title:"Electric Bell Timer & Siren Setup", category:"school", desc:"Timer-based school bell system for scheduled lessons and break periods." },
    { id:6, image:"assets/kosh 6.jpeg", title:"Solar Surveillance Installation", category:"solar", desc:"Solar-powered security equipment installed for dependable remote monitoring." },
    { id:7, image:"assets/kosh 12.jpeg", title:"Completed School Bell Installation", category:"school", desc:"Professional electric bell and siren installation completed on site." },
    { id:8, image:"assets/kosh 8.jpeg", title:"Completed Roof-Mounted CCTV Setup", category:"cctv", desc:"Finished CCTV installation with a secure, properly aligned camera setup." }
  ],
  contact: {
    phone: "+254769021360",
    email: "thekosh12@gmail.com",
    whatsapp: "254769021360",
    location: "Kenya — available nationwide",
    socials: [
      { name:"GitHub", url:"https://github.com/Ck-kosh", icon:"github" },
      { name:"LinkedIn", url:"https://linkedin.com/in/thekosh12", icon:"linkedin" }
    ]
  }
};
