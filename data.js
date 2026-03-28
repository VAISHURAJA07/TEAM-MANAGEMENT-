// Shared Team Dataset
const members = [
    { name: "Shriram V", roll: "7376241CS446", domain: "Big Data Analytics and Machine Learning", roles: ["DEVELOPMENT TEAM"], primarySkill: "GERMAN", secondarySkill: "SELF", primaryOne: "Big Data Analytics and Machine Learning", primaryTwo: "Edge AI", secondaryOne: "Data Acquisition System", secondaryTwo: "Manufacturing and Fabrication", specialization: "Bussiness process intelligence", rp: 5210, ap: 211, abbr: "SV", gh: "https://github.com/shriramvasanthan", lc: "https://leetcode.com/u/Lighting_god/", hr: "https://www.hackerrank.com/profile/shriramvasanthan", in: "#" },
    { name: "Vaishuraja E", roll: "7376241CS447", domain: "Blockchain Technology", roles: ["DEVELOPMENT TEAM"], primarySkill: "GERMAN", secondarySkill: "SELF", primaryOne: "Embedded Systems & Firmware", primaryTwo: "Blockchain Technology", secondaryOne: "Agentic AI & LLM Optimization", secondaryTwo: "IoT and Sensor Integration", specialization: "GEN AI", rp: 5140, ap: 501, abbr: "VE", gh: "https://github.com/VAISHURAJA07", lc: "https://leetcode.com/u/X196k6I54L/", hr: "https://www.hackerrank.com/profile/vaishuraja07e", in: "#" },
    { name: "Thanush G", roll: "7376241CS437", domain: "Digital Signal Processing", roles: ["PPT & UI/UX DEVELOPER"], primarySkill: "GERMAN", secondarySkill: "SELF", primaryOne: "Digital Signal Processing", primaryTwo: "VLSI & Circuit Design", secondaryOne: "Computer Vision & Image Processing", secondaryTwo: "Unmanned Aerial Systems", specialization: "Continuous improvement", rp: 5720, ap: 156, abbr: "TG", gh: "https://github.com/thanush1205", lc: "https://leetcode.com/u/thanush_12_/", hr: "NIL", in: "#" },
    { name: "Sri Vanjith T", roll: "7376241CS407", domain: "Computer Vision and Image Processing", roles: ["PPT & UI/UX DEVELOPER"], primarySkill: "GERMAN", secondarySkill: "SELF", primaryOne: "VLSI & Circuit Design", primaryTwo: "Computer Vision and Image Processing", secondaryOne: "Precision Agriculture (Agri-Tech)", secondaryTwo: "Manufacturing and Fabrication", specialization: "UI/UX", rp: 2600, ap: 11, abbr: "SVT", gh: "https://github.com/srivanjith", lc: "https://leetcode.com/u/Sri_vanjith_T/", hr: "https://www.hackerrank.com/profile/srivanjiththang2", in: "#" },
    { name: "Sidesh K V S", roll: "7376241CS394", domain: "Natural Language Processing", roles: ["RESEARCH TEAM"], primarySkill: "GERMAN", secondarySkill: "COLLEGE", primaryOne: "Natural Language Processing", primaryTwo: "Unmanned Aerial Systems", secondaryOne: "Computer Vision & Image Processing", secondaryTwo: "Agentic AI & LLM Optimization", specialization: "Quality tools", rp: 1430, ap: 7, abbr: "SK", gh: "https://github.com/sideshkvs", lc: "https://leetcode.com/u/Wc3TubPcSF/", hr: "https://www.hackerrank.com/profile/sideshkvs_cs24", in: "#" },
    { name: "Sree Sivesh S", roll: "7376241CS403", domain: "IoT and Sensor Integration", roles: ["IPR TEAM"], primarySkill: "GERMAN", secondarySkill: "SELF", primaryOne: "IoT and Sensor Integration", primaryTwo: "Cyber Security and Cryptography", secondaryOne: "Blockchain Technology", secondaryTwo: "Embedded Systems & Firmware", specialization: "IPR", rp: 3440, ap: 3, abbr: "SS", gh: "https://github.com/bleacher22", lc: "NIL", hr: "https://www.hackerrank.com/profile/sreesivesh2006", in: "#" },
    { name: "Sri Ram R", roll: "7376241CS406", domain: "Full-Stack Software Development", roles: ["MARKETING TEAM"], primarySkill: "GERMAN", secondarySkill: "SELF", primaryOne: "Computer Vision and Image Processing", primaryTwo: "Full-Stack Software Development", secondaryOne: "Precision Agriculture (Agri-Tech)", secondaryTwo: "PCB Design and Development", specialization: "Report writing", rp: 1360, ap: 305, abbr: "SR", gh: "https://github.com/SRIRAMtech143", lc: "https://leetcode.com/u/SRIRAM_847/", hr: "NIL", in: "#" },
    { name: "Venkat Surya N", roll: "7376241CS454", domain: "Edge AI", roles: ["MARKETING TEAM"], primarySkill: "GERMAN", secondarySkill: "SELF", primaryOne: "Cloud Computing", primaryTwo: "Natural Language Processing", secondaryOne: "Edge AI", secondaryTwo: "Manufacturing and Fabrication", specialization: "AR VR, UI/UX", rp: 4290, ap: 0, abbr: "VN", gh: "https://github.com/venkatsurya555", lc: "https://leetcode.com/u/venkatraji/", hr: "NIL", in: "#" },
    { name: "Surya G P", roll: "7376241CS423", domain: "Cloud Computing and DevOps and IT Infra", roles: ["DEVELOPMENT TEAM"], primarySkill: "JAPANESE", secondarySkill: "SELF", primaryOne: "DevOps and IT Infra", primaryTwo: "Cloud Computing", secondaryOne: "Cyber Security and Cryptography", secondaryTwo: "Agentic AI & LLM Optimization", specialization: "IPR", rp: 5120, ap: 41, abbr: "SP", gh: "https://github.com/suryagpcs24-eng", lc: "https://leetcode.com/u/surya15sho/", hr: "NIL", in: "#" },
    { name: "Sanjay B", roll: "7376241CS359", domain: "Cyber Security and Cryptography", roles: ["RESEARCH TEAM"], primarySkill: "GERMAN", secondarySkill: "SELF", primaryOne: "Cyber Security and Cryptography", primaryTwo: "Cloud Computing", secondaryOne: "Full-Stack Software Development", secondaryTwo: "Blockchain Technology", specialization: "Continuous improvement", rp: 3640, ap: 3, abbr: "SB", gh: "https://github.com/sanjaybmcbe-byte", lc: "https://leetcode.com/u/sanjay_bala06/", hr: "NIL", in: "#" },
    { name: "Subavarthini S", roll: "7376251CS424", domain: "Blockchain Technology", roles: ["PRESENTATION TEAM"], primarySkill: "GERMAN", secondarySkill: "N/A", primaryOne: "Blockchain Technology", primaryTwo: "Agentic AI & LLM Optimization", secondaryOne: "Full-Stack Software Development", secondaryTwo: "Data Acquisition System", specialization: "AR VR", rp: 1710, ap: 1086, abbr: "SS", gh: "https://github.com/subavarthini1505-byte", lc: "https://leetcode.com/u/subavarthini1505/", hr: "NIL", in: "#" },
    { name: "Poovitha S", roll: "7376251CS335", domain: "Big Data Analytics and machine learning", roles: ["DEVELOPMENT TEAM"], primarySkill: "GERMAN", secondarySkill: "N/A", primaryOne: "Embedded Systems & Firmware", primaryTwo: "Data Acquisition System", secondaryOne: "Big Data Analytics and machine learning", secondaryTwo: "Power Electronics & Grid Integration", specialization: "Gen AI", rp: 2020, ap: 1564, abbr: "PS", gh: "https://github.com/poovithascs25-stack", lc: "https://leetcode.com/u/Poovitha_1505/", hr: "NIL", in: "#" },
    { name: "Jashmitha R", roll: "7376251CS226", domain: "Cloud Computing", roles: ["MARKETING TEAM"], primarySkill: "GERMAN", secondarySkill: "N/A", primaryOne: "Cloud Computing", primaryTwo: "Big Data Analytics and machine learning", secondaryOne: "Unmanned Aerial Systems", secondaryTwo: "Full-Stack Software Development", specialization: "UI/UX", rp: 1510, ap: 502, abbr: "JR", gh: "https://github.com/jashravi01-cmd", lc: "https://leetcode.com/u/Jashmitha_Ravikumar01/", hr: "NIL", in: "#" },
    { name: "Sonali T S", roll: "7376252AD340", domain: "DevOps and IT Infra", roles: ["PRESENTATION TEAM"], primarySkill: "GERMAN", secondarySkill: "N/A", primaryOne: "VLSI & Circuit Design", primaryTwo: "Precision Agriculture (Agri-Tech)", secondaryOne: "Cloud Computing", secondaryTwo: "DevOps and IT Infra", specialization: "IPR", rp: 1700, ap: 704, abbr: "ST", gh: "https://github.com/sonalits549", lc: "https://leetcode.com/u/sonalisarappuli/", hr: "NIL", in: "#" },
    { name: "Kalaisudar T", roll: "7376252AD202", domain: "Cyber Security and Cryptography", roles: ["DEVELOPMENT TEAM"], primarySkill: "GERMAN", secondarySkill: "N/A", primaryOne: "IoT and Sensor Integration", primaryTwo: "Cyber Security and Cryptography", secondaryOne: "PCB Design and Development", secondaryTwo: "Power Electronics & Grid Integration", specialization: "Research Methodlogy", rp: 1690, ap: 808, abbr: "KT", gh: "https://github.com/kalaisudartad25", lc: "https://leetcode.com/u/kalaisudar/", hr: "NIL", in: "#" }
];

// Mapping theme colors for aesthetic variety
const colorPalette = [
    { text: 'text-blue-400', bg: 'bg-blue-400', border: 'border-blue-500/20', light: 'bg-blue-500/10' },
    { text: 'text-emerald-400', bg: 'bg-emerald-400', border: 'border-emerald-500/20', light: 'bg-emerald-500/10' },
    { text: 'text-purple-400', bg: 'bg-purple-400', border: 'border-purple-500/20', light: 'bg-purple-500/10' },
    { text: 'text-orange-400', bg: 'bg-orange-400', border: 'border-orange-500/20', light: 'bg-orange-500/10' }
];

function getRoleColor(role) {
    if (role.includes('DEVELOPMENT TEAM')) return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    if (role.includes('RESEARCH TEAM')) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (role.includes('MARKETING TEAM')) return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
    if (role.includes('PRESENTATION TEAM')) return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
    return 'text-white/80 bg-white/5 border-white/10';
}

// Global Event Timeline Dataset
const events = [
    { title: "DR.DEV", location: "SRM Institute of Science & Technology @CHE", participants: ["SRI VANJITH T", "SREE SIVESH S", "SHRIRAM V"] },
    { title: "HYPERSPACE", location: "IPEC @DEL", participants: ["VAISHURAJA E"] },
    { title: "SNAP AR", location: "Dayananda Sagar College of Engineering @BLG", participants: ["SHRIRAM V", "VAISHURAJA E", "SREE SIVESH S", "SIDESH K V S", "VENKAT SURYA N", "SANJAY B"] },
    { title: "ROBOYUDH", location: "Sathybhama university @CHE", participants: ["SREE SIVESH S", "VAISHURAJA E", "SHRIRAM V", "SIDESH K V S"] },
    { title: "MECHNOTRON 2026", location: "Coimbatore Institute of Technology @CBE", participants: ["SIDESH K V S", "SREE SIVESH S"] },
    { title: "SNAP AR (ROUND 2)", location: "SRM Institute of Science & Technology @CHE", participants: ["VAISHURAJA E", "SIDESH K V S", "VENKAT SURYA N"] },
    { title: "E-HORIZON", location: "KONGU ENGINEERING COLLEGE @ERODE", participants: ["VAISHURAJA E", "SHRIRAM V", "THANUSH G"] },
    { title: "TECHNOXION 2025", location: "NODIA STADIUM @DEL", participants: ["VAISHURAJA E"] },
    { title: "TECHFEST 2024", location: "IIT MUMBAI @MUM", participants: ["VAISHURAJA E"] },
    { title: "FIESTA", location: "KPR @CBE", participants: ["VENKAT SURYA N", "SANJAY B", "SHRIRAM V"] },
    { title: "PITCH CRAFT", location: "Dayananda Sagar College of Engineering @BLG", participants: ["SREE SIVESH S", "SIDESH K V S", "VAISHURAJA E", "SRI VANJITH T"] },
    { title: "BIT HACK 01", location: "BANNARI AMMAN INSTITUE OF TECHNOLGY @ SATHY", participants: ["SHRIRAM V"] },
    { title: "BIT HACK 02", location: "BANNARI AMMAN INSTITUE OF TECHNOLGY @ SATHY", participants: ["SHRIRAM V"] }
];

// Merge session-saved custom events to persist across page loads
if (typeof window !== 'undefined' && window.sessionStorage) {
    try {
        const customEvents = JSON.parse(sessionStorage.getItem('customEvents') || '[]');
        if (customEvents.length > 0) {
            events.unshift(...customEvents);
        }
    } catch (e) {
        console.error("Could not load custom events from session", e);
    }
}
