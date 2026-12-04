/* ============================================================
   SITE CONTENT
   Everything on the website that changes over time lives here.
   To add a project, copy one block in PROJECTS and edit it.
   To add an experience, add a line to TIMELINE (newest first).
   Images go in the images/ folder.
   ============================================================ */

window.SITE = {

  /* ---------- Projects (shown as cards; click one for the full write-up) ---------- */
  PROJECTS: [
    {
      id: "sign",
      title: "Campus directional sign",
      short: "Designed, funded and installed a 4 x 8 ft sign at my high school, from mock-up to concrete footings.",
      cover: "images/sign-finished.jpg",
      coverFit: "cover",
      tags: ["Design", "Build", "Leadership"],
      when: "Jan to Jun 2025",
      role: "Project lead",
      team: "5 students",
      tools: "SolidWorks, power tools",
      highlights: ["Pitched the idea to my principal and got school and district approval", "Led a 5-person team and taught them to use the tools", "Broke up compacted soil with a jackhammer to set 24 in concrete footings"],
      stats: [["$406", "of a $450 budget"], ["109 hrs", "total project time"], ["24 in", "post embedment"]],
      sections: [
        { h: "The problem", p: "Visitors at games and events at Rancho Bernardo High School had no clear way to find the stadium, gym, pool or fields. Nobody asked me to fix it. I drew a dimensioned layout and a mock-up, pitched it to the principal, and got approval from the school and district, including permission to dig." },
        { h: "Design", list: [
          "3/4 in MDO plywood panel, made for painted outdoor signs, sealed with polyurethane and capped with aluminum C-channel to keep water out of the plies.",
          "Two 2.375 in galvanized steel posts set 24 in deep in concrete to stay plumb under wind load.",
          "Four pipe straps clamp the panel to the posts, so the panel can be replaced without touching the footings."
        ]},
        { h: "Build", p: "I ran the budget, purchasing and schedule, planned every work session and taught the team to use the tools. Funding came from the school and Frost Lumber. Fabrication and installation took place June 3 to 11, 2025." },
        { h: "What went wrong, and the fix", list: [
          "Paint bled under the stencils, so I switched to better stencils and longer drying time between coats.",
          "The site could have had buried lines, so I requested a district inspection before we dug.",
          "The soil was too compacted to dig by hand, so we broke it up with a portable jackhammer and water."
        ]},
        { h: "After", p: "I later modeled the as-built sign in SolidWorks (panel, posts, caps, strap brackets and footings) to check the real assembly against my design." }
      ],
      gallery: [
        { src: "images/sign-finished.jpg", cap: "The finished sign on the walkway to the stadium entrance.", fit: "cover" },
        { src: "images/sign-drilling.jpg", cap: "Drilling the bracket bolt pattern.", fit: "cover" },
        { src: "images/sign-install.jpg", cap: "Bracing the posts while the footings cure.", fit: "cover" },
        { src: "images/sign-cad.jpg", cap: "As-built SolidWorks assembly.", fit: "contain" }
      ]
    },
    {
      id: "robot",
      title: "1 lb combat robot",
      short: "Modeling the chassis and vertical-spinner weapon of an antweight robot for ACE Robotics.",
      cover: "images/ace-cad.png",
      coverFit: "contain",
      tags: ["Design", "CAD", "Robotics"],
      status: "In design. Build and testing in Winter 2027.",
      when: "Oct 2026 to now",
      role: "Chassis and weapon CAD",
      team: "5 students",
      tools: "SolidWorks",
      highlights: ["Sloped wedge on the front and sides, with wheels that keep driving when flipped","Helped pick the weapon motor, drive motors and battery to fit under 1 lb", "Planned a power switch and weapon lock to meet SPARC safety rules"],
      stats: [["1 lb", "weight limit"], ["6 x 4 in", "early footprint"], ["25°", "front wedge"]],
      sections: [
        { h: "The robot", p: "ACE (Anteater Combat Engineering) builds fighting robots. Our Lightweight Subteam is designing a 1 lb vertical spinner. Every part has to fit under the weight limit, and the robot has to pass SPARC safety rules before it can compete. I'm modeling the chassis and the weapon in SolidWorks." },
        { h: "Design choices", list: [
          "Sloped wedge on the front and sides to get under opponents and protect the wheels.",
          "2-wheel drive with wheels tall enough to keep driving when the robot gets flipped.",
          "Brushless weapon motor, brushed gearmotors for drive and a 3S LiPo battery, picked for fast spin-up at low weight.",
          "A power switch and a physical weapon lock, laid out in our electronics plan."
        ]},
        { h: "Next", p: "Finalize the CAD and wiring diagram in January, then 3D print the chassis, wire the electronics and test in February." }
      ],
      gallery: [
        { src: "images/ace-cad.png", cap: "Early team CAD: chassis, wedge and weapon mounts.", fit: "contain" },
        { src: "images/ace-weapon.png", cap: "The spinning weapon.", fit: "contain" },
        { src: "images/ace-top.png", cap: "Top view with wheels and wedge.", fit: "contain" },
        { src: "images/ace-electronics.jpg", cap: "Our hand-drawn electronics layout.", fit: "contain" },
        { src: "images/ace-sketch.jpg", cap: "Early concept sketch from our design review.", fit: "contain" }
      ]
    },
    {
      id: "transit",
      title: "Transit network design",
      short: "Designed a 19-stop bus route for a regional transportation competition. Our team placed 5th of 26.",
      cover: "images/itc-route.jpg",
      coverFit: "cover",
      tags: ["Design", "Analysis", "Competition"],
      when: "Oct to Nov 2026",
      role: "Route designer",
      team: "6 students",
      tools: "AutoCAD",
      highlights: ["Designed the 8.3 mile Hyde Park / North Logan route with 19 stops", "Routed buses along 1200 E to stay off congested US-91", "Our team plan came in at $932,542 a year, under the $1M budget"],
      stats: [["5th", "of 26 teams"], ["19", "stops on my route"], ["35-40 min", "between buses"]],
      sections: [
        { h: "The challenge", p: "The 2026 Interdistrict Transportation Competition, hosted by Utah State University's ITE student chapter, asked teams to expand public transit into three growing cities in Cache County, Utah, propose a mobility hub, and keep yearly operating costs under $1 million. Judges scored technical design, a written report and a presentation." },
        { h: "My route", list: [
          "Designed the Hyde Park / North Logan fixed route, connecting schools, parks, a hospital and underserved neighborhoods to existing Routes 5 and 15.",
          "Routed it along 1200 E to keep buses off the congested US-91 main street.",
          "Set service at one bus every 35 to 40 minutes, based on a comparable existing route, and estimated its operating cost at about $234,000 a year."
        ]},
        { h: "The team plan", p: "Two new fixed routes, two on-demand zones and a mobility hub, for $932,542 a year: under the $1M budget." }
      ],
      gallery: [
        { src: "images/itc-route.jpg", cap: "My proposed Hyde Park / North Logan route (yellow), its stops and the mobility hub.", fit: "contain" },
        { src: "images/itc-timetable.png", cap: "Main stops and estimated times on my route.", fit: "contain" }
      ]
    },
    {
      id: "air",
      title: "California air quality tool",
      short: "\"Breathe CA,\" a MATLAB program that ranks counties by air quality and explains the risk in plain language.",
      cover: "images/aq-ranked.png",
      coverFit: "contain",
      tags: ["Analysis", "Code"],
      when: "Mar to Jun 2026",
      role: "Developer",
      team: "4 students",
      tools: "MATLAB",
      highlights: ["Wrote the function that sorts a county's AQI into the 6 EPA levels", "Built charts that rank counties and break down their main pollutants", "Checked the data for sampling bias with a scatter plot"],
      stats: [["6", "visualizations"], ["6", "EPA risk levels"]],
      sections: [
        { h: "How it works", p: "Built for ENGRMAE 10 at UC Irvine. The user types in a California county. The program checks the input, reports that county's air quality data, and explains each measurement in plain language." },
        { h: "What I built", list: [
          "A function that sorts a county's median AQI into the six EPA categories, from Good to Hazardous.",
          "Charts that rank counties, compare air quality to population, and break down each county's main pollutants and types of air days.",
          "A scatter plot of monitoring days against maximum AQI to check the data for sampling bias."
        ]}
      ],
      gallery: [
        { src: "images/aq-ranked.png", cap: "Counties ranked by median AQI, from most to least polluted.", fit: "contain" },
        { src: "images/aq-pie.png", cap: "Types of air days for one county, color-coded to the EPA scale.", fit: "contain" },
        { src: "images/aq-function.png", cap: "The AQI classification function.", fit: "contain" }
      ]
    },
    {
      id: "solar",
      title: "UCI Solar Car",
      short: "Keeping the bill of materials and part orders on track for a student-built solar car.",
      cover: "images/solar-track.jpg",
      coverFit: "cover",
      tags: ["Operations", "Teamwork"],
      when: "Oct 2026 to now",
      role: "Operations coordinator",
      team: "3 subteams",
      tools: "BOM, procurement",
      highlights: ["Maintain the BOM across the electrical, mechanical and aerodynamics subteams", "Track part orders against the build schedule and flag delays early"],
      stats: [],
      sections: [
        { h: "Bill of materials", p: "I maintain the BOM and technical documentation for the car's subsystems, tracking part specifications, revisions and lead times across the electrical, mechanical and aerodynamics subteams." },
        { h: "Procurement", p: "I track component orders against the manufacturing schedule and flag supply and timeline risks ahead of builds and test days." }
      ],
      gallery: [
        { src: "images/solar-track.jpg", cap: "The team's car on track. Photo: UCI Solar Car.", fit: "cover" },
        { src: "images/solar-build.jpg", cap: "Team members fitting the car's top shell. Photo: UCI Solar Car.", fit: "cover" },
        { src: "images/solar-inspection.jpg", cap: "The car during inspection at competition. Photo: UCI Solar Car.", fit: "cover" },
        { src: "images/solar-comp.jpg", cap: "The team with the car at competition. Photo: UCI Solar Car.", fit: "cover" }
      ]
    }
  ],

  /* ---------- Experience timeline (newest first) ---------- */
  TIMELINE: [
    { when: "Nov 2026", what: "Interdistrict Transportation Competition", detail: "5th of 26 teams.", link: "transit" },
    { when: "Oct 2026", what: "UCI Solar Car", detail: "Operations coordinator: BOM and procurement.", link: "solar" },
    { when: "Oct 2026", what: "ACE Robotics", detail: "Lightweight Subteam: designing a 1 lb combat robot.", link: "robot" },
    { when: "Mar 2026", what: "Breathe CA (MATLAB)", detail: "ENGRMAE 10 team project.", link: "air" },
    { when: "Jan 2026", what: "Lezele Football Club", detail: "Youth program development. Grew participation 25% and coach youth soccer in Japanese." },
    { when: "Sep 2025", what: "Started at UC Irvine", detail: "Engineering. Dean's Honor List Fall 2025, Winter 2026, Spring 2026." },
    { when: "Aug 2025", what: "Eagle Scout", detail: "Scouting America." },
    { when: "Jun 2025", what: "Campus directional sign installed", detail: "Rancho Bernardo High School.", link: "sign" }
  ],

  /* ---------- Skills ---------- */
  SKILLS: {
    "Software": ["SolidWorks", "AutoCAD", "MicroStation", "MATLAB", "ANSYS", "Microsoft 365", "Premiere Pro"],
    "Fabrication": ["Drills", "Electric saws", "Table saw", "Router", "Planer", "Portable jackhammer", "Concrete footings"],
    "Languages": ["English", "Japanese"]
  }
};
