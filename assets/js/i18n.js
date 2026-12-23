/* ==========================================================================
   MIONA Powders — i18n
   Elements are marked with data-i18n / data-i18n-html / data-i18n-placeholder
   / data-i18n-aria-label / data-i18n-alt attributes holding a dot-path into FLX_I18N[lang].
   The German pages in de/ are built from these texts: after any change here or
   in a root page, run  node tools/build-de.mjs
   ========================================================================== */

window.FLX_I18N = {
  en: {
    consent: {
      title: "Analytics cookies",
      text: "With your consent we use HubSpot cookies to understand how visitors find and use this site, and to link your visits to an enquiry you send us. Without consent, no cookies are set; we only count page views anonymously and without cookies (Cloudflare Web Analytics). You can change your choice at any time under “Cookie settings” in the footer. <a href=\"privacy.html#analytics\">Privacy policy</a>",
      accept: "Accept",
      decline: "Decline"
    },
    nav: { knowledgeArticles: "Articles", sub: { articles: "Further reading on powders", electronics: "Electronics and pastes", jetting: "Binder jetting", additive: "Additive manufacturing", beam: "Electron beam melting", direct: "Direct sintering", press: "Pressing and sintering", lpbf: "Laser absorption and powder data", europe: "Raw materials and EU targets", compare: "Energy, absorption, availability", faq: "Purity, samples, certificates, price" }, home: "Home", products: "Products", knowledge: "Knowledge", knowledgeLpbf: "LPBF with infrared lasers", knowledgeEurope: "European residues", knowledgeCompare: "Mechanical or gas-atomised", knowledgeFaq: "Common questions", company: "Company", news: "News", career: "Career", contact: "Contact" },
    common: {
      skip: "Skip to content",
      readMore: "Learn more",
      viewGrades: "View the powder grades",
      talkToUs: "Talk to us",
      requestQuote: "Request a quote",
      printDatasheet: "Print / save as PDF",
      jumpTo: "Jump to"
    },
    footer: {
      tagline: "Recycled copper powder, engineered by grain size.",
      explore: "Explore",
      company: "Company",
      legal: "Legal",
      imprint: "Imprint",
      privacy: "Privacy policy",
      cookies: "Cookie settings",
      newsletter: {
        title: "Newsletter",
        text: "Occasional updates on new grades, trials and production capacity. No spam.",
        label: "Email address",
        placeholder: "name@company.com",
        submit: "Subscribe",
        consent: "I would like to receive the MIONA Powders newsletter by email. I can unsubscribe at any time. Details in the <a href=\"privacy.html#newsletter\">privacy policy</a>.",
        error: "Please enter a valid email address and tick the box.",
        success: "Almost done: please confirm your subscription via the link we have just emailed you.",
        failed: "The sign-up did not go through. Please try again or email us at info@miona-powders.com."
      },
      rights: "© 2026 MIONA Powders. All rights reserved.",
      address: "Freiberg, Saxony, Germany",
      supporters: "Supporters",
      project: "MIONA Powders grows out of the EXIST research transfer project FlexCycle Solutions at TU Bergakademie Freiberg.",
      funding: {
        eu: "Co-financed by the European Union",
        saxony: "This measure is co-financed by tax revenue on the basis of the budget passed by the Saxon State Parliament.",
        bmwe: "Funded by the Federal Ministry for Economic Affairs and Energy on the basis of a decision by the German Bundestag",
        iart: "IART – Institute of Mineral Processing Machines and Recycling Systems Technology"
      }
    },
    home: {
      eyebrow: "Deep tech · recycled copper powder",
      title: "From Scrap to Powder. From Waste to Value.",
      titleHtml: "From Scrap to Powder.<br>From Waste to Value.",
      lede: "MIONA Powders turns thin-walled copper residues into high-performance powder. Our patented process is purely mechanical — no melting, no inert gas — and sorts the powder into six grades by particle size.",
      spectrumLabel: "Particle-size spectrum",
      spectrumCta: "See all six grades →",
      stats: [
        { value: "&gt;97%", label: "less energy than gas atomisation" },
        { value: "&lt;100 °C", label: "process temperature" },
        { value: "~2×", label: "laser absorption at 1070 nm" },
        { value: "&gt;99.9%", label: "copper purity" }
      ],
      process: {
        eyebrow: "The process",
        title: "Mechanical conversion, not melt atomisation.",
        lede: "Conventional copper powder is made by melting primary or secondary copper and then atomising it with gas or water — an energy-intensive route. MIONA takes thin-walled metallic residues already close to the right form factor and refines them mechanically into powder."
      },
      compare: {
        conventional: {
          title: "Conventional atomisation",
          items: [
            "Starts from primary or secondary copper",
            "Melts the metal at ~1085 °C and atomises it, usually under inert gas",
            "9,000 kWh and more per tonne for gas atomisation",
            "Smooth, glossy particles reflect infrared lasers"
          ]
        },
        flexycle: {
          title: "MIONA Process",
          items: [
            "Starts from thin-walled copper residues",
            "No melting — mechanical comminution and classification below 100 °C",
            "Around 650 kWh per tonne, no inert gas",
            "Rough, spheroidal particles absorb laser light and interlock under pressure"
          ]
        }
      },
      applications: {
        title: "Where MIONA powder goes to work",
        items: [
          { title: "Additive manufacturing", desc: "MP-AM absorbs about twice as much 1070 nm laser light as gas-atomised powder, for LPBF and DED on standard infrared machines." },
          { title: "Press & sinter", desc: "Rough particles interlock for high green strength, from plain bearings to structural parts." },
          { title: "Cold spray", desc: "Copper coatings, for example on aluminium busbars for e-mobility. A rough particle surface can improve adhesion." },
          { title: "Power electronics", desc: "Fine fractions as a starting material for copper-based sinter pastes, in development with users." }
        ]
      },
      gallery: {
        title: "Application examples",
        lede: "First parts built from our powder.",
        alts: ["Two copper plates with raised IART lettering, 3D-printed by LPBF from MIONA powder", "Microscope image of the rough surface of a copper part printed by LPBF, scale bar 2000 µm", "Round copper disc, sintered from MIONA powder"],
        items: [
          "LPBF — printed copper parts",
          "LPBF — surface of a printed part",
          "Sintering — sintered copper part"
        ]
      },
      pair: {
        feedstock: { label: "Feedstock", text: "thin-walled copper residues", alt: "Thin-walled copper residues" },
        powder: { label: "Result", text: "copper powder", alt: "Copper powder" }
      },
      energy: {
        eyebrow: "Energy demand",
        title: "650 kWh per tonne. Melt routes need many times more.",
        lede: "Nothing is melted and no inert gas is needed, so the mechanical route uses a fraction of the energy of established powder production.",
        chartLabel: "Specific energy demand, kWh per tonne of copper powder",
        values: ["~650", "2,000–2,500", "~4,000", "9,000–166,000", "~25,000"],
        ticks: ["0", "5,000", "10,000", "15,000", "20,000", "25,000"],
        rows: [
          "MIONA mechanical process",
          "Water atomisation",
          "Electrolytic powder",
          "Gas atomisation (literature range)",
          "Free-fall hot-gas atomisation (N₂)"
        ],
        note: "Lighter segments show a range. The gas-atomisation range continues far beyond the chart. Sources: Ehmsen et al., J. Manuf. Syst. 82 (2025); Cebula et al., Sustain. Mater. Technol. 33 (2022)."
      },
      cta: { title: "Get a sample sized to your process.", button: "Request a quote" }
    },
    products: {
      eyebrow: "Product range",
      title: "Six grades, one spectrum.",
      lede: "Every MP grade sits at a defined position on the particle-size spectrum below — from ultrafine sintering powder to broad press-and-sinter granulate. Several grades' cuts overlap, so each gets its own row. Select a grade to jump to its datasheet.",
      spectrumHint: "Click a grade for its full datasheet",
      customFraction: "Need a cut outside these six? We also classify to custom particle-size fractions on request.",
      specLabels: {
        particleSize: "Particle size",
        sphericity: "Sphericity",
        morphology: "Morphology",
        apparentDensity: "Apparent density",
        tapDensity: "Tap density",
        bulkDensity: "Bulk density",
        specificSurface: "Specific surface",
        flowability: "Flowability (Hall)",
        greenStrength: "Green strength",
        absorption: "Laser absorption (1070 nm)",
        copperContent: "Copper content",
        oxygenContent: "Oxygen content",
        consolidationRoute: "Consolidation route",
        feedstock: "Feedstock"
      },
      applicationsLabel: "Applications",
      fcp20: {
        photoAlt: "Micrograph of MP-20 particles",
        eyebrow: "Sintering &amp; electronics · ultrafine",
        tagline: "Ultrafine powder for sinter-active electronics.",
        desc: "MP-20 is classified below 20 µm for maximum specific surface area, giving it high sinter activity in conductive pastes, contacts and fine sintered structures.",
        specs: {
          particleSize: "&lt;20 µm",
          sphericity: "&gt;0.9",
          specificSurface: "High (BET)",
          tapDensity: "~3.8 g/cm³",
          copperContent: "&gt;99.9%",
          feedstock: "100% recycled"
        },
        applications: "Electronics, sintered contacts, conductive pastes"
      },
      fcpbj: {
        photoAlt: "Micrograph of MP-BJ particles",
        eyebrow: "Additive manufacturing · Binder Jetting",
        tagline: "Fine spherical powder for binder jetting.",
        desc: "Classified for consistent recoating and high green density in binder-jet printing, MP-BJ supports fine feature resolution ahead of the sintering step to full density.",
        specs: {
          particleSize: "20–45 µm",
          sphericity: "&gt;0.9",
          flowability: "~16 s/50 g",
          apparentDensity: "~4.5 g/cm³",
          copperContent: "&gt;99.9%",
          feedstock: "100% recycled"
        },
        applications: "Binder jetting, complex geometries, batch AM production"
      },
      fcpam: {
        photoAlt: "Micrograph of MP-AM particles",
        eyebrow: "Additive manufacturing · LPBF/DED",
        tagline: "Spherical powder built for laser processing.",
        desc: "Spheroidal and free-flowing, MP-AM is tailored to laser powder bed fusion and directed energy deposition. Its rough surface absorbs about twice as much 1070 nm laser light as gas-atomised powder, which widens the process window on standard infrared machines.",
        specs: {
          particleSize: "20–63 µm",
          sphericity: "&gt;0.9",
          apparentDensity: "~4.0 g/cm³",
          tapDensity: "~4.8 g/cm³",
          flowability: "~14 s/50 g",
          copperContent: "&gt;99.9%",
          oxygenContent: "≤400 ppm",
          absorption: "~2× gas-atomised",
          feedstock: "100% recycled"
        },
        applications: "LPBF of pure-copper parts, DED, high-conductivity components"
      },
      fcpebm: {
        photoAlt: "Micrograph of MP-EBM particles",
        eyebrow: "Additive manufacturing · Electron Beam Melting",
        tagline: "Coarser spherical powder suited to electron-beam processing.",
        desc: "Tailored to the larger beam spot and vacuum environment of electron beam melting, MP-EBM balances flowability with reduced fines for stable powder-bed spreading.",
        specs: {
          particleSize: "63–100 µm",
          sphericity: "&gt;0.9",
          apparentDensity: "~5.1 g/cm³",
          copperContent: "&gt;99.9%",
          feedstock: "100% recycled"
        },
        applications: "EBM of copper components, high-conductivity parts"
      },
      fcpsi: {
        photoAlt: "Micrograph of MP-Si particles",
        eyebrow: "Sintering · SPS &amp; pressureless",
        tagline: "Engineered for spark plasma and pressureless sintering.",
        desc: "MP-Si is tailored to direct consolidation via spark plasma sintering (SPS) or pressureless sintering routes, reaching high density without a separate pressing step.",
        specs: {
          particleSize: "45–150 µm",
          sphericity: "&gt;0.9",
          consolidationRoute: "SPS / pressureless sintering",
          apparentDensity: "~4.0 g/cm³",
          greenStrength: "90 % of water-atomised powder",
          flowability: "High",
          copperContent: "&gt;99.9%",
          feedstock: "100% recycled"
        },
        applications: "SPS-consolidated parts, pressureless-sintered components, functional structures"
      },
      fcppm: {
        photoAlt: "Micrograph of MP-PM particles",
        eyebrow: "Powder metallurgy · press &amp; sinter",
        tagline: "Rough surface, built for green strength.",
        desc: "MP-PM's rough particle surfaces interlock under pressure, giving strong green compacts for classic press-and-sinter routes — 90 % of the green strength of water-atomised powder in first trials. The broadest of the six grades, for general powder-metallurgy use where a tight process-specific cut isn't required.",
        specs: {
          particleSize: "20–150 µm",
          sphericity: "&gt;0.9",
          morphology: "Rough, spheroidal",
          apparentDensity: "~2.6 g/cm³",
          greenStrength: "90 % of water-atomised powder",
          copperContent: "&gt;99.9%",
          feedstock: "100% recycled"
        },
        applications: "Press &amp; sinter components, bearings, structural parts"
      }
    },
    prod: {
      g20: {
        code: "MP-20",
        title: "Fine copper powder for electronics and pastes: MP-20",
        answer: "MP-20 is a fine copper powder below 20 µm for conductive pastes, sintered contacts and fine sintered structures. Miona Powders makes it from industrial residues of the electronics industry, purely mechanically and without melting.",
        aboutTitle: "Fine particles for sintering",
        p1: "Fine particles have a large surface relative to their mass. This helps sintering and allows thin layers and small structures.",
        p2: "Production takes around 650 kWh per tonne. That is up to 97 % less energy than gas atomisation.",
        note: "Values marked “To be confirmed” are target or approximate values without a published measurement. Values marked “open” have not been published yet.",
        tables: {
          spec: {
            cols: ["Value"],
            rows: [
              ["Particle size range", "To be confirmed", "< 20 µm"],
              ["Copper content", "To be confirmed", "> 99.9 %"],
              ["Oxygen content", "To be confirmed", "open"],
              ["D10 / D50 / D90", "To be confirmed", "open"],
              ["Sphericity", "To be confirmed", "> 0.9"],
              ["Specific surface (BET)", "To be confirmed", "open"],
              ["Apparent density", "To be confirmed", "open"],
              ["Tap density", "To be confirmed", "~ 3.8 g/cm³"]
            ]
          }
        }
      },
      bj: {
        code: "MP-BJ",
        title: "Copper powder for binder jetting: MP-BJ",
        answer: "MP-BJ is a copper powder in the size range 20–45 µm for binder jetting. Miona Powders makes it from industrial residues of the electronics industry, purely mechanically and without melting.",
        aboutTitle: "Printing first, sintering afterwards",
        p1: "In binder jetting a binder joins the powder layer by layer, and the part is sintered afterwards. The process works without a laser, so the reflectivity of copper plays no role in printing. What counts is an even powder layer and good sintering behaviour.",
        p2: "Production takes around 650 kWh per tonne. That is up to 97 % less energy than gas atomisation.",
        note: "Values marked “To be confirmed” are target or approximate values without a published measurement. Values marked “open” have not been published yet.",
        tables: {
          spec: {
            cols: ["Value"],
            rows: [
              ["Particle size range", "To be confirmed", "20–45 µm"],
              ["Copper content", "To be confirmed", "> 99.9 %"],
              ["Oxygen content", "To be confirmed", "open"],
              ["D10 / D50 / D90", "To be confirmed", "open"],
              ["Sphericity", "To be confirmed", "> 0.9"],
              ["Apparent density", "To be confirmed", "~ 4.5 g/cm³"],
              ["Tap density", "To be confirmed", "open"],
              ["Flow rate (Hall)", "To be confirmed", "~ 16 s/50 g"],
              ["Density after sintering", "To be confirmed", "open"]
            ]
          }
        }
      },
      ebm: {
        code: "MP-EBM",
        title: "Copper powder for electron beam melting: MP-EBM",
        answer: "MP-EBM is a copper powder in the size range 63–100 µm for electron beam melting (EBM). It contains at least 99.95 % copper. Miona Powders makes it from industrial residues of the electronics industry, purely mechanically and without melting.",
        aboutTitle: "Coarser powder for the electron beam",
        p1: "In electron beam melting an electron beam melts the powder in a vacuum. The process therefore does not depend on how much laser light copper absorbs. It usually works with coarser powder than laser powder bed fusion.",
        p2: "Production takes around 650 kWh per tonne. That is up to 97 % less energy than gas atomisation.",
        note: "Preliminary values from the MP-AM Cu (H) data sheet, grade 63/100, measured on laboratory and pilot batches at TU Bergakademie Freiberg. We are not publishing values for parts made by electron beam melting yet.",
        tables: {
          spec: {
            cols: ["Value"],
            rows: [
              ["Copper content", "Electrogravimetry", "≥ 99.95 %"],
              ["Oxygen content", "Carrier gas hot extraction", "0.02–0.04 %"],
              ["Other elements, total", "ICP-OES", "≤ 0.03 %"],
              ["Particle size range", "Air jet sieving", "63–100 µm"],
              ["D10 / D50 / D90", "ISO 13322-2", "65 / 81 / 104 µm"],
              ["Sphericity", "ISO 13322-2", "0.9"],
              ["Apparent density", "ISO 3923-1", "3.85 g/cm³"],
              ["Tap density", "ISO 3953", "4.4 g/cm³"],
              ["Hausner ratio", "Calculated", "1.14"],
              ["Flow rate (Hall)", "ISO 4490", "17 s/50 g"]
            ]
          }
        }
      },
      si: {
        code: "MP-Si",
        title: "Copper powder for direct sintering: MP-Si",
        answer: "MP-Si is a copper powder in the size range 45–150 µm for spark plasma sintering (SPS) and pressureless sintering. SPS samples made from our powder reach 98.9 % relative density and 95 % IACS. Miona Powders makes it from industrial residues of the electronics industry, purely mechanically and without melting.",
        aboutTitle: "Sintering without a separate pressing step",
        p1: "In spark plasma sintering, pressure and electric current act on the powder at the same time and compact it directly. In pressureless sintering the loose powder is densified by heat alone.",
        p2: "Production takes around 650 kWh per tonne. That is up to 97 % less energy than gas atomisation.",
        note: "Preliminary values from the MP-PM Cu data sheet: powder values for grade 45/150, sintered values from SPS samples. Measured on laboratory and pilot batches at TU Bergakademie Freiberg and TU Chemnitz; some powder values are calculated. We are not publishing values for pressureless sintering yet.",
        tables: {
          spsValues: {
            cols: ["Value"],
            rows: [
              ["Relative density", "Archimedes", "98.9 %"],
              ["Hardness", "Vickers", "58 HV 0.3"],
              ["Electrical conductivity", "–", "55.2 MS/m"],
              ["Conductivity in % IACS", "Calculated", "95 %"],
              ["Yield strength Rp0.2", "Mini tensile test", "94 MPa"],
              ["Tensile strength Rm", "Mini tensile test", "146 MPa"],
              ["Uniform elongation Ag", "Mini tensile test", "7 %"]
            ]
          },
          spec: {
            cols: ["Value"],
            rows: [
              ["Copper content", "Electrogravimetry", "> 99.7 %"],
              ["Particle size range", "Air jet sieving", "45–150 µm"],
              ["D10 / D50 / D90", "ISO 13322-2", "78 / 115 / 151 µm"],
              ["SPAN (D90 − D10) / D50", "ISO 13322-2", "0.63"],
              ["Sphericity", "ISO 13322-2", "> 0.9"],
              ["Apparent density", "ISO 3923-1", "3.8 g/cm³"],
              ["Tap density", "ISO 3953", "4.4 g/cm³"],
              ["Hausner ratio", "Calculated", "1.16"],
              ["Flow rate (Hall)", "ISO 4490", "17.5 s/50 g"],
              ["Pycnometer density", "Gas pycnometry", "8.89 g/cm³"]
            ]
          }
        }
      },
      common: {
        value: "Value",
        check: "To be confirmed",
        open: "open",
        draft: "Draft: values are still being reviewed by the team",
        linkPlain: "All values",
        nav20: "MP-20 for electronics and pastes",
        navBj: "MP-BJ for binder jetting",
        navEbm: "MP-EBM for electron beam melting",
        navSi: "MP-Si for direct sintering",
        spsValues: "Properties after spark plasma sintering",
        pdf: "Data sheet (PDF, English)",
        cta: "Discuss requirements",
        prop: "Property",
        method: "Method",
        spec: "Powder specification",
        state: "What the values stand for",
        link: "All values and data sheet",
        navAm: "MP-AM for additive manufacturing",
        navPm: "MP-PM for pressing and sintering",
        sintered: "Properties after sintering"
      },
      am: {
        code: "MP-AM Cu (H)",
        title: "Copper powder for additive manufacturing: MP-AM",
        answer: "MP-AM Cu (H) is a spherical copper powder for additive manufacturing and powder metallurgy. It comes in two grades, 20–63 µm and 63–100 µm, contains at least 99.95 % copper and absorbs 50 % of laser light at 1,070 nm. Miona Powders makes it from industrial residues of the electronics industry, purely mechanically and without melting.",
        aboutTitle: "Two grades for different processes",
        p1: "Grade 20/63 is the usual size range for laser powder bed fusion (LPBF). Grade 63/100 is coarser and suits processes that work with larger particles, such as directed energy deposition (DED).",
        p2: "Production takes around 650 kWh per tonne. That is up to 97 % less energy than gas atomisation.",
        alt: "Two heaps of MP-AM copper powder on a white surface",
        caption: "MP-AM Cu (H) powder",
        note: "Typical values, measured on laboratory and pilot batches at TU Bergakademie Freiberg. The data sheet is preliminary; qualification at production scale is under way.",
        tables: {
          spec: {
            cols: ["Grade 20/63", "Grade 63/100"],
            rows: [
              ["Copper content", "Electrogravimetry", "≥ 99.95 %", "≥ 99.95 %"],
              ["Oxygen content", "Carrier gas hot extraction", "0.02–0.04 %", "0.02–0.04 %"],
              ["Other elements, total", "ICP-OES", "≤ 0.03 %", "≤ 0.03 %"],
              ["Particle size range", "Air jet sieving", "20–63 µm", "63–100 µm"],
              ["D10 / D50 / D90", "ISO 13322-2", "36 / 49 / 64 µm", "65 / 81 / 104 µm"],
              ["Sphericity", "ISO 13322-2", "0.9", "0.9"],
              ["Apparent density", "ISO 3923-1", "4.02 g/cm³", "3.85 g/cm³"],
              ["Tap density", "ISO 3953", "4.8 g/cm³", "4.4 g/cm³"],
              ["Hausner ratio", "Calculated", "1.20", "1.14"],
              ["Flow rate (Hall)", "ISO 4490", "15.5 s/50 g", "17 s/50 g"]
            ]
          }
        }
      },
      pm: {
        code: "MP-PM Cu",
        title: "Copper powder for pressing and sintering: MP-PM",
        answer: "MP-PM Cu is a copper powder for pressing and sintering in the grades 20–100 µm and 45–150 µm. Sintered samples reach 92 % IACS after cold pressing and 95 % IACS after spark plasma sintering. Miona Powders makes it from industrial residues of the electronics industry, purely mechanically and without melting.",
        aboutTitle: "Behaviour in pressing and sintering",
        p1: "The powder compacts better than spherical gas-atomised copper. Cold pressing at 500 MPa gives a relative green density of about 88 %, and parts shrink by less than 1 % during sintering.",
        p2: "After spark plasma sintering the microstructure is finer than with gas-atomised powder, which gives higher hardness and yield strength. Green strength reaches 90 % of water-atomised copper.",
        alt: "Electron micrograph of rounded MP-PM copper particles, scale bar 100 µm",
        caption: "MP-PM Cu powder, SEM at 432×, IEC TU Bergakademie Freiberg",
        note: "Typical values, measured on laboratory and pilot batches at TU Bergakademie Freiberg and TU Chemnitz; some powder values are calculated. The data sheet is preliminary; qualification at production scale is under way.",
        tables: {
          sintered: {
            cols: ["Cold pressed + sintered", "Spark plasma sintered"],
            rows: [
              ["Relative density", "Archimedes", "94.4 %", "98.9 %"],
              ["Hardness", "Vickers", "42 HV 0.3", "58 HV 0.3"],
              ["Electrical conductivity", "–", "53.5 MS/m", "55.2 MS/m"],
              ["Conductivity in % IACS", "Calculated", "92 %", "95 %"],
              ["Yield strength Rp0.2", "Mini tensile test", "62 MPa", "94 MPa"],
              ["Proof stress Rp0.02", "Mini tensile test", "44 MPa", "63 MPa"],
              ["Tensile strength Rm", "Mini tensile test", "100 MPa", "146 MPa"],
              ["Uniform elongation Ag", "Mini tensile test", "5 %", "7 %"],
              ["Young’s modulus", "Mini tensile test", "108 GPa", "108 GPa"]
            ]
          },
          spec: {
            cols: ["Grade 20/100", "Grade 45/150"],
            rows: [
              ["Copper content", "Electrogravimetry", "> 99.7 %", "> 99.7 %"],
              ["Particle size range", "Air jet sieving", "20–100 µm", "45–150 µm"],
              ["D10 / D50 / D90", "ISO 13322-2", "42 / 70 / 101 µm", "78 / 115 / 151 µm"],
              ["SPAN (D90 − D10) / D50", "ISO 13322-2", "0.84", "0.63"],
              ["Sphericity", "ISO 13322-2", "> 0.9", "> 0.9"],
              ["Apparent density", "ISO 3923-1", "4.0 g/cm³", "3.8 g/cm³"],
              ["Tap density", "ISO 3953", "4.56 g/cm³", "4.4 g/cm³"],
              ["Hausner ratio", "Calculated", "1.14", "1.16"],
              ["Flow rate (Hall)", "ISO 4490", "16 s/50 g", "17.5 s/50 g"],
              ["Pycnometer density", "Gas pycnometry", "8.89 g/cm³", "8.89 g/cm³"],
              ["Green strength vs. water-atomised copper", "–", "90 %", "90 %"]
            ]
          }
        }
      }
    },
    know: {
      articles: { basics: "Basics", title: "Articles", label: "Article", contents: "In this article" },
      "more": "More on this topic",
      "cta": {
        "title": "Questions about your application?",
        "button": "Discuss requirements"
      },
      "hub": {
        "eyebrow": "Knowledge",
        "title": "Which copper powder suits your process?",
        "lede": "Two powders of the same purity can behave very differently in the laser, the press and the furnace. Here you can see which figures reveal the difference, how our powder compares and when another one is the better choice.",
        "links": {
          "lpbf": [
            "Copper powder for LPBF with infrared lasers",
            "Gas-atomised copper powder absorbs 18 % of infrared laser light, MP-AM 50 %. What that changes in printing and what is still open."
          ],
          "europe": [
            "Copper powder from European residues",
            "By 2030, a quarter of the strategic raw materials used in the EU should come from recycling. What copper powder made in Saxony can contribute."
          ],
          "compare": [
            "Mechanically made or gas-atomised",
            "650 instead of up to 20,000 kWh per tonne speaks for the mechanical route. When gas-atomised powder is still the better choice."
          ],
          "faq": [
            "Common questions",
            "Can the powder be ordered yet, and are there certificates? Short answers, including to awkward questions."
          ]
        }
      },
      "europe": {
        "eyebrow": "Raw materials · Europe",
        "title": "Copper powder from European residues",
        "answer": "The EU classes copper as a strategic raw material. Miona Powders makes copper powder in Saxony from regional industrial residues of the electronics industry, purely mechanically and without melting. Material that is already here stays here and becomes powder for additive manufacturing and sintering.",
        "why": [
          "Why the origin of copper matters",
          [
            "The European Commission lists copper as a strategic raw material [1]. This puts it among the materials that are especially important for energy, digital and defence technologies.",
            "For these materials the Critical Raw Materials Act sets targets for 2030: at least 25 % of annual EU consumption is to come from recycling, at least 40 % is to be processed in the EU, and no more than 65 % is to come from a single third country [2].",
            "For buyers this makes origin a question of supply security as well as of price."
          ]
        ],
        "table": {
          "title": "EU targets for 2030",
          "lede": "Benchmarks of the Critical Raw Materials Act for strategic raw materials, as a share of annual EU consumption [2].",
          "head": [
            "Stage",
            "Benchmark",
            "Share"
          ],
          "rows": [
            [
              "Extraction in the EU",
              "at least",
              "10 %"
            ],
            [
              "Processing in the EU",
              "at least",
              "40 %"
            ],
            [
              "Recycling in the EU",
              "at least",
              "25 %"
            ],
            [
              "From one third country",
              "at most",
              "65 %"
            ]
          ]
        },
        "how": [
          "What we contribute",
          [
            "Our starting material is industrial residues of the electronics industry from the region. We turn them directly into copper powder, without remelting. That takes around 650 kWh per tonne, compared with up to 20,000 kWh per tonne for gas atomisation.",
            "The process was developed at TU Bergakademie Freiberg. The pilot plant is being set up on the CircEcon campus in Lusatia, also in Saxony."
          ]
        ],
        "limits": [
          "What we cannot promise yet",
          [
            "We are in the pilot phase. Our quantities are small and do not replace an established supply chain. We also cannot provide certified proof of origin or a product carbon footprint yet.",
            "If origin plays a role in your purchasing, we would like to know which evidence you need. We are setting up our quality documentation now."
          ]
        ],
        "sources": "[1] European Commission, <a href=\"https://single-market-economy.ec.europa.eu/sectors/raw-materials/areas-specific-interest/critical-raw-materials_en\" target=\"_blank\" rel=\"noopener\">Critical raw materials</a>. [2] European Commission, <a href=\"https://single-market-economy.ec.europa.eu/sectors/raw-materials/areas-specific-interest/critical-raw-materials/critical-raw-materials-act_en\" target=\"_blank\" rel=\"noopener\">Critical Raw Materials Act</a>. Energy: Ehmsen et al., J. Manuf. Syst. 82 (2025); Cebula et al., Sustain. Mater. Technol. 33 (2022). Own data: Miona Powders."
      },
      "compare": {
        "eyebrow": "Production routes",
        "title": "Mechanically made or gas-atomised copper powder",
        "answer": "Gas-atomised copper powder is made from molten copper and is available in series quality. Miona Powders makes copper powder mechanically from residues, below 100 °C. This takes up to 97 % less energy, and the powder absorbs more infrared laser light. It is still in the pilot phase, however.",
        "table": {
          "title": "Both routes side by side",
          "lede": "Copper powder for additive manufacturing. Our values are typical values from laboratory and pilot batches.",
          "head": [
            "Property",
            "Miona Powders",
            "Gas-atomised"
          ],
          "rows": [
            [
              "Starting material",
              "Industrial residues",
              "Molten copper"
            ],
            [
              "Melting",
              "No, below 100 °C",
              "Yes, above 1,085 °C"
            ],
            [
              "Inert gas",
              "Not needed",
              "Usual"
            ],
            [
              "Energy per tonne",
              "~ 650 kWh",
              "up to 20,000 kWh"
            ],
            [
              "Absorption at 1,070 nm",
              "50 %",
              "18 %"
            ],
            [
              "Sphericity",
              "0.9",
              "Typically very high"
            ],
            [
              "Availability",
              "Pilot phase",
              "Series product"
            ]
          ]
        },
        "ours": [
          "When our powder is worth a look",
          [
            "With infrared lasers around 1,070 nm, because more of the light reaches the powder. For pressing and sintering, because MP-PM reaches 90 % of the green strength of water-atomised copper in our measurements. And wherever the energy used to make a material counts."
          ]
        ],
        "gas": [
          "When gas-atomised powder is the better choice",
          [
            "If you need large quantities right away, or a powder already qualified for your process. If your machine has a green or blue laser and runs reliably with established powder, the absorption advantage also matters less."
          ]
        ],
        "sinter": [
          "How our powder performs after sintering",
          [
            "Our powder for pressing and sintering, MP-PM, has already been measured in the sintered state. After spark plasma sintering it reaches a relative density of 98.9 % and an electrical conductivity of 95 % IACS. After cold pressing and sintering the values are 94.4 % and 92 % IACS.",
            "We do not have reliable values for LPBF parts yet."
          ]
        ],
        "sources": "Energy: Ehmsen et al., J. Manuf. Syst. 82 (2025); Cebula et al., Sustain. Mater. Technol. 33 (2022). Figures in the literature vary widely by plant and gas. Own data: Miona Powders, preliminary data sheets MP-AM Cu (H) and MP-PM Cu, December 2026. Absorption measured by UV-Vis spectroscopy, conductivity calculated in % IACS."
      },
      "faq": {
        "eyebrow": "Knowledge",
        "title": "Common questions about our copper powder",
        "answer": "Short answers on powder, production and ordering. All figures are typical values from laboratory and pilot batches.",
        "groups": [
          [
            "Powder",
            [
              [
                "Which processes is the powder intended for?",
                "For additive manufacturing (LPBF, DED, binder jetting, electron beam melting) and for pressing and sintering. The grades differ mainly in particle size, from below 20 to 150 µm."
              ],
              [
                "How pure is the copper powder?",
                "For MP-AM we measure at least 99.95 % copper and 0.02 to 0.04 % oxygen. For MP-PM the copper content is above 99.7 %."
              ],
              [
                "How well does the powder absorb laser light?",
                "MP-AM absorbs 50 % of the light at 1,070 nm, a gas-atomised reference powder 18 %. Measured by UV-Vis spectroscopy."
              ],
              [
                "What electrical conductivity can be reached?",
                "Samples made from MP-PM reach 95 % IACS after spark plasma sintering and 92 % IACS after cold pressing and sintering. We do not have reliable values for LPBF parts yet."
              ]
            ]
          ],
          [
            "Production",
            [
              [
                "What is the powder made from?",
                "From industrial residues of the electronics industry, purely mechanically and without melting."
              ],
              [
                "How much energy does production take?",
                "Around 650 kWh per tonne, compared with up to 20,000 kWh per tonne for gas atomisation. That is up to 97 % less."
              ],
              [
                "Where is it produced?",
                "In Saxony, Germany. The process was developed at TU Bergakademie Freiberg, and the pilot plant is being set up on the CircEcon campus in Lusatia."
              ],
              [
                "Is Miona Powders the same as FlexCycle Solutions?",
                "Yes. FlexCycle Solutions is the name of the research transfer project at TU Bergakademie Freiberg from which Miona Powders is growing."
              ]
            ]
          ],
          [
            "Ordering",
            [
              [
                "Can the powder be ordered now?",
                "Not yet as a series product. We are in the pilot phase and discuss test quantities individually."
              ],
              [
                "Are there certificates for each batch?",
                "Not yet. Preliminary data sheets are available. Tell us which evidence you need, because we are setting up our quality documentation now."
              ],
              [
                "What does the powder cost?",
                "That depends on grade, quantity and requirements. We discuss prices in person."
              ],
              [
                "What should an inquiry include?",
                "Process, machine, the particle size you need and the properties that matter most to you."
              ]
            ]
          ]
        ]
      }
    },
    lpbf: {
      "eyebrow": "Additive manufacturing · LPBF",
      "title": "Copper powder for LPBF with infrared lasers",
      "answer": "Copper reflects more than 95 % of infrared laser light, which makes it hard to melt on common LPBF machines. MP-AM, the copper powder from Miona Powders for additive manufacturing, absorbs 50 % of the light at 1,070 nm. A gas-atomised reference powder absorbs 18 %. MP-AM is made from industrial residues of the electronics industry, purely mechanically and without melting.",
      "why": {
        "title": "Why copper is difficult to print",
        "p1": "Many machines for laser powder bed fusion (LPBF) work with infrared lasers at wavelengths around 1,070 nm. In this range copper reflects most of the light: a reflectivity of more than 95 % is reported at 1,064 nm [1]. Only a small part of the laser power is left to melt the metal.",
        "p2": "Copper also conducts heat very well, so the energy that does get in flows away from the melt pool quickly. The result can be incomplete melting and pores in the part.",
        "p3": "There are two ways to tackle this. Green and blue lasers are absorbed better by copper [1], but they require a machine with such a laser. The other way is a powder that absorbs more infrared light. This is where MP-AM comes in."
      },
      "abs": {
        "title": "Absorption at 1,070 nm compared",
        "chart": "Absorbed share of laser light at 1,070 nm",
        "rows": [
          "MP-AM Cu (H)",
          "Gas-atomised copper (reference)"
        ],
        "values": [
          "50 %",
          "18 %"
        ],
        "note": "Measured by UV-Vis spectroscopy on powder. Typical values from laboratory and pilot batches at TU Bergakademie Freiberg.",
        "p": "In this measurement MP-AM absorbs around 2.8 times as much light as the gas-atomised reference. More of the laser power therefore reaches the powder. Absorption alone does not make a dense part, though: laser power, scan speed and layer thickness still have to be matched to the machine and the powder."
      },
      "data": {
        "title": "MP-AM powder data",
        "lede": "Preliminary data for the 20–63 µm fraction used for LPBF.",
        "head": [
          "Property",
          "Method",
          "Value"
        ],
        "rows": [
          [
            "Copper content",
            "Electrogravimetry",
            "≥ 99.95 %"
          ],
          [
            "Oxygen content",
            "Carrier gas hot extraction",
            "0.02–0.04 %"
          ],
          [
            "Particle size D10 / D50 / D90",
            "ISO 13322-2",
            "36 / 49 / 64 µm"
          ],
          [
            "Sphericity",
            "ISO 13322-2",
            "0.9"
          ],
          [
            "Apparent density",
            "ISO 3923-1",
            "4.02 g/cm³"
          ],
          [
            "Tap density",
            "ISO 3953",
            "4.8 g/cm³"
          ],
          [
            "Flow rate (Hall)",
            "ISO 4490",
            "15.5 s/50 g"
          ],
          [
            "Absorption at 1,070 nm",
            "UV-Vis spectroscopy",
            "50 %"
          ]
        ],
        "note": "Typical values from laboratory and pilot batches. Qualification at production scale is under way.",
        "link": "MP-AM in the product range"
      },
      "status": {
        "title": "Where we stand",
        "p1": "First parts have been printed from our powder by LPBF. We are not publishing density or electrical conductivity of printed parts yet, because we do not have reliable values. They will appear here once they have been measured.",
        "p2": "The process is at technology readiness level (TRL) 5, and we are preparing the pilot line. For LPBF we are looking for pilot partners who want to test the powder on their own machine and tell us which properties matter to them.",
        "alt": "Two copper plates with raised IART lettering, 3D-printed by LPBF from Miona powder",
        "caption": "Copper parts printed by LPBF from our powder"
      },
      "faq": {
        "title": "Common questions",
        "items": [
          {
            "q": "Is MP-AM suitable for machines with an infrared laser?",
            "a": "That is what it is being developed for. The 20–63 µm fraction is aimed at LPBF machines with lasers around 1,070 nm. The process parameters have to be worked out for each machine."
          },
          {
            "q": "Is copper powder from residues less pure?",
            "a": "No. The measured copper content of MP-AM is at least 99.95 %, with 0.02 to 0.04 % oxygen."
          },
          {
            "q": "How much energy does production take?",
            "a": "Around 650 kWh per tonne, compared with up to 20,000 kWh per tonne for gas atomisation. That is up to 97 % less."
          },
          {
            "q": "Can the powder be ordered now?",
            "a": "Not yet as a series product. We are in the pilot phase and discuss test quantities individually. Material, machine and the most important requirements help us to assess a request."
          }
        ]
      },
      "sources": {
        "title": "Source",
        "text": "[1] Cabrioli et al., J. Manuf. Mater. Process. 9 (2025) 320, <a href=\"https://doi.org/10.3390/jmmp9090320\" target=\"_blank\" rel=\"noopener\">doi.org/10.3390/jmmp9090320</a>. All data on MP-AM: Miona Powders, preliminary data sheet MP-AM Cu (H), version 0.1, December 2026."
      },
      "cta": {
        "title": "Testing copper on an infrared machine?",
        "button": "Discuss requirements"
      },
      "link": "Copper powder for LPBF"
    },
    company: {
      eyebrow: "Company",
      title: "Eight hundred and fifty years of mining, one new material loop.",
      lede: "MIONA Powders was spun out of TU Bergakademie Freiberg — the world's oldest mining academy — in the town that has defined European metallurgy for over eight centuries.",
      story: "Freiberg has mined and processed metal since the 12th century. MIONA continues that lineage with a different resource: not ore from the ground, but thin-walled copper residues from industrial production. Our team developed the process at the Institute of Mineral Processing Machines and Recycling Systems Technology (IART) at TU Bergakademie Freiberg. This mechanical route turns that residue directly into powder, skipping the melt step that conventional powder production depends on.",
      valuesTitle: "What we hold to",
      values: [
        { title: "Mechanical, not melted", desc: "Every process step avoids re-melting the metal, cutting energy demand at the source." },
        { title: "Closed-loop by design", desc: "Feedstock comes from production residues, not fresh mining — the loop closes before the metal ever becomes waste." },
        { title: "Defined grades, not one-size-fits-all", desc: "Six defined grades mean customers order by particle size and morphology, not a single one-size-fits-all powder." }
      ],
      teamTitle: "Leadership",
      teamPhotoAlt: "The MIONA Powders team in Freiberg",
      lab: { label: "Our lab at IART", credit: "Photo: IART", alt: "Test rig in the IART lab" },
      freiberg: { label: "Freiberg, Saxony", credit: "Photo: TU Bergakademie Freiberg / Universitätsbibliothek", alt: "View over Freiberg, Saxony" },
      roles: {
        mech: "Mechanical Engineer",
        cs: "Computer Engineer",
        env: "Environmental Engineer",
        tb: "Computer engineering · finance &amp; economic viability",
        jg: "Production &amp; lightweight engineering · strategy &amp; customers",
        et: "Environmental engineering · process development &amp; validation",
        pn: "Mechanical engineering · comminution &amp; automation"
      },
      milestones: {
        eyebrow: "Milestones",
        title: "From research project to company",
        items: [
          { title: "CuprAlUp", desc: "A research project funded through the German Federal Ministry for Economic Affairs (ZIM). It examined fine copper fractions and ran the first laser cladding tests with mechanically made powder." },
          { title: "Patent applications", desc: "German application DE 10 2023 115 631 filed in June 2023, followed by the European application EP 4 480 604 in June 2024." },
          { title: "LiCARE", desc: "A project funded by the German Federal Environmental Foundation (DBU), extending the work to coating applications and further material streams." },
          { title: "Validation funding &amp; pilot plant", desc: "Funded by the Sächsische Aufbaubank and the EU, we are assessing the technical and economic case for a spin-off. In parallel, a semi-industrial pilot plant is being set up on the CircEcon circular-economy campus in Lusatia." },
          { title: "EXIST research transfer", desc: "Funded through the EXIST programme as the research transfer project FlexCycle Solutions: scaling the process up to a pilot line, producing standardised powder batches, testing them with pilot users and preparing the spin-off." },
          { title: "Incorporation", desc: "Planned founding as a GmbH in Chemnitz, close to the TU Chemnitz technology campus and 40 km from Freiberg." }
        ]
      },
      network: {
        title: "Research network",
        lede: "Partners for testing, qualification and scale-up.",
        partners: [
          "Home institute, with labs for analysis, liberation and comminution",
          "Additive manufacturing trials",
          "Additive manufacturing trials, including LPBF",
          "Founders' network that has supported the team for over three years",
          "Circular-economy campus in Lusatia, site of our pilot plant"
        ]
      }
    },
    news: {
      pageTitle: "MIONA Powders — News",
      eyebrow: "News",
      title: "What's happening at MIONA Powders",
      lede: "Press, milestones and updates from our team.",
      posts: {
        formnext: {
          date: "21 November 2026",
          category: "Press release",
          title: "MIONA Powders wins the formnext Sustainability Award 2026",
          awardAlt: "The MIONA Powders team on stage at Formnext with the Sustainability Award trophy and a cheque for 4,000 euros",
          awardCaption: "Award ceremony at Formnext 2026, Frankfurt am Main",
          trophiesAlt: "The six formnext Awards 2026 trophies: Design, Sustainability, Rookie, Ambassador, Revolution and Start-up",
          trophiesCaption: "The formnext Awards 2026 — we were nominated for Rookie and Sustainability",
          trophiesCredit: "Photo: Formnext – Mesago Messe Frankfurt GmbH / Mathias Kutt",
          p1: "From 17 to 20 November 2026 our team spent the whole week at Formnext in Frankfurt am Main, the world's leading trade fair for additive manufacturing. We were nominated for two of the formnext Awards, the Rookie Award and the Sustainability Award, and won the Sustainability Award, which comes with prize money of €4,000. Back then we were still competing under our project name FlexCycle Solutions.",
          p2: "We see the award as recognition of our approach: we make copper powder for additive manufacturing and sintering from thin-walled copper residues — purely mechanically, without melting and without inert gas. Having that recognised on the industry's most important stage means a great deal to us and gives us momentum for the next steps.",
          p3: "Formnext is one of the most important trade fairs for us and for our future start-up. Over four days we had a great many good conversations and gathered important information. We made valuable contacts with equipment manufacturers and potential customers, explored new trends in additive manufacturing and took several ideas straight back into our business development.",
          p4: "All in all, we came home with considerably more work than we left with — and that is exactly how it should be. The prize money and above all the many new contacts go straight into our next phase: from December 2026 we are building our pilot line within the EXIST research transfer programme.",
          p5: "Many thanks to the organisers of the formnext Awards, to everyone who talked to us in Frankfurt, and to everyone at TU Bergakademie Freiberg who supports us along the way."
        },
        mdr: {
          date: "10 November 2026",
          category: "Press",
          title: "MDR Sachsenspiegel reports on our spin-off from TU Bergakademie Freiberg",
          play: "Watch the report",
          videoAria: "MDR Sachsenspiegel report on MIONA Powders",
          credit: "Video: MDR Sachsenspiegel · Report: Monika Di Carlo",
          p1: "MDR visited us for its regional news programme Sachsenspiegel at the Institute of Mineral Processing Machines and Recycling Systems Technology (IART) of TU Bergakademie Freiberg. The report shows how we turn copper scrap into high-quality copper powder for additive manufacturing and sintering — purely mechanically, without melting and without inert gas.",
          p2: "Alongside Eric Trebeck and Julius Eik Grimmenstein from our founding team, Karina Sopp, Vice-Rector for Sustainability and Entrepreneurship at TU Bergakademie Freiberg, also speaks in the report. For us it marks a milestone on the way from research to our own company: from December 2026 we are building our pilot line within the EXIST research transfer programme, and the company is set to be founded in 2028.",
          p3: "Many thanks to the MDR team and to everyone at TU Bergakademie Freiberg who supports us along the way."
        }
      }
    },
    career: {
      eyebrow: "Career",
      title: "Build the mechanical alternative with us.",
      lede: "We're a small, engineering-led team from Freiberg, taking a patented process from the lab to a pilot line. If you don't see an open role but want to work on closed-loop metallurgy, we'd like to hear from you.",
      openTitle: "Open applications",
      openBody: "Tell us about your background and what you'd want to work on — we review every application personally.",
      form: {
        name: "Name", email: "Email", phone: "Phone (optional)",
        field: "Field of interest",
        fieldOptions: ["Mechanical / process engineering", "Electrical / electronics", "Business / operations", "Other"],
        message: "Message",
        cv: "CV / Resume (optional)",
        cvHint: "PDF or Word document, up to 5 MB.",
        portfolio: "Portfolio link (optional)",
        submit: "Send application",
        success: "Thanks — your application has been sent. We'll get back to you soon.",
        error: "Something went wrong sending your application — please email us directly at info@miona-powders.com instead.",
        errorRequired: "This field is required.",
        errorEmail: "Enter a valid email address."
      }
    },
    contact: {
      eyebrow: "Contact",
      title: "Talk to the team.",
      lede: "Questions about a grade, sample material for your own trials, or a research partnership — reach us directly.",
      infoTitle: "Contact details",
      address: "Freiberg, Saxony, Germany",
      generalTitle: "General inquiry",
      quoteTitle: "Request a quote",
      form: {
        name: "Name", company: "Company (optional)", companyRequired: "Company",
        email: "Email", message: "Message",
        grade: "Grades of interest",
        gradeHint: "Select one or more.",
        errorGrade: "Please choose at least one grade.",
        gradeOptions: ["MP-20", "MP-BJ", "MP-AM", "MP-EBM", "MP-Si", "MP-PM", "Not sure yet"],
        quantity: "Estimated quantity",
        submitGeneral: "Send message",
        submitQuote: "Request quote",
        successGeneral: "Thanks — your email client should have opened with your message ready to send.",
        successQuote: "Thanks — your email client should have opened with your request ready to send.",
        sentGeneral: "Thanks — your message has been sent. We'll get back to you soon.",
        sentQuote: "Thanks — your request has been sent. We'll get back to you soon.",
        error: "Your message could not be sent. Please email us directly at info@miona-powders.com.",
        errorRequired: "This field is required.",
        errorEmail: "Enter a valid email address."
      }
    },
    film: { play: "Watch the film", aria: "MIONA Powders image film" },
    ph: {
      sem: "Micrograph: MP particles (SEM)",
      teamWork: "Photo: the team at work in the lab"
    },
    legal: {
      imprint: {
        pageTitle: "MIONA Powders — Imprint",
        title: "Imprint",
        intro: "MIONA Powders is a start-up project in preparation at the Institute of Mineral Processing Machines and Recycling Systems Technology (IART) of TU Bergakademie Freiberg, within the EXIST research transfer project FlexCycle Solutions. No company has been founded yet; until then, the person named below is the provider of this website.",
        providerTitle: "Information pursuant to § 5 DDG (German Digital Services Act)",
        provider: "Julius Eik Grimmenstein<br>c/o TU Bergakademie Freiberg<br>Institut für Aufbereitungsmaschinen und Recyclingsystemtechnik (IART)<br>Lampadiusstraße 4<br>09599 Freiberg<br>Germany",
        contactTitle: "Contact",
        contact: "Phone: +49&nbsp;3731&nbsp;39&nbsp;3768<br>Email: <a href=\"mailto:info@miona-powders.com\">info@miona-powders.com</a>",
        responsibleTitle: "Responsible for content pursuant to § 18 (2) MStV",
        responsible: "Julius Eik Grimmenstein, address as above",
        registerTitle: "Commercial register and VAT",
        register: "There is no commercial register entry and no VAT identification number yet, as no company has been founded so far.",
        creditsTitle: "Image credits",
        credits: "View over Freiberg: TU Bergakademie Freiberg / Universitätsbibliothek. Lab photo: IART. Unless stated otherwise, all other photos, micrographs and the image film are by the MIONA Powders team and IART. Video in the news post of 10 November 2026: MDR Sachsenspiegel. Trophy photo in the news post of 21 November 2026: Formnext – Mesago Messe Frankfurt GmbH / Mathias Kutt. The logos of our supporters belong to their respective owners."
      },
      privacy: {
        pageTitle: "MIONA Powders — Privacy policy",
        title: "Privacy policy",
        controllerTitle: "1. Controller",
        controller: "Controller within the meaning of the GDPR (start-up project MIONA Powders; no company has been founded yet):<br><br>Julius Eik Grimmenstein<br>c/o TU Bergakademie Freiberg<br>Institut für Aufbereitungsmaschinen und Recyclingsystemtechnik (IART)<br>Lampadiusstraße 4<br>09599 Freiberg<br>Germany<br>Email: <a href=\"mailto:info@miona-powders.com\">info@miona-powders.com</a><br>Phone: +49&nbsp;3731&nbsp;39&nbsp;3768",
        overviewTitle: "2. Overview",
        overview: "Visiting this website sets no cookies unless you actively agree to analytics cookies (section 7). Besides our hosting provider, only Cloudflare receives data, for anonymous, cookieless visitor statistics and for redirecting our additional domains to this website (section 8). Fonts, scripts, images and the video are delivered by our hosting provider. If you use a form or subscribe to the newsletter, your details are stored in our customer relationship management system HubSpot (sections 4 and 6).",
        hostingTitle: "3. Hosting",
        hosting: "This website is provided via GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. When you visit the site, GitHub processes technically necessary data, in particular your IP address, the date and time of access, the page requested and information about your browser and operating system, in order to deliver the website and keep it secure. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest lies in providing the website securely and reliably. Data may be transferred to the USA in the process; GitHub participates in the EU-U.S. Data Privacy Framework. Further information: <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">GitHub Privacy Statement</a>.",
        formsTitle: "4. Contact and quote forms",
        forms: "If you use the contact or quote form, we process the data you enter (name, company, email address, your message and, for quote requests, grade of interest and estimated quantity) together with the page from which you sent it, in order to answer your enquiry and manage our customer relationships. The form is transmitted to two processors: Web3Forms (web3forms.com), which forwards the submission to us by email and whose servers may be located outside the EU, and HubSpot (see section 7), where your details are stored as a contact in our CRM. If you have agreed to analytics cookies, the enquiry is linked to your earlier visits to this website. The legal basis is Art. 6(1)(b) GDPR where your enquiry relates to a possible contract (e.g. a quote request), and otherwise Art. 6(1)(f) GDPR, based on our interest in answering enquiries and maintaining business contacts. We delete your details when they are no longer needed for this purpose or when you object, unless statutory retention obligations apply.",
        emailTitle: "5. Contact by email or phone",
        email: "If you contact us by email or phone, we process your details to handle your enquiry on the same legal bases as above and may record them as a contact in HubSpot.",
        newsletterTitle: "6. Newsletter",
        newsletter: "If you subscribe to our newsletter, we process your email address to send it to you. Sign-up uses the double opt-in procedure: you receive an email with a confirmation link, and you are only added once you click it. We store the time of sign-up and confirmation and the consent text you agreed to, so that we can prove your consent. Newsletter dispatch is handled by HubSpot (see section 7), which also records whether newsletters are opened and which links are clicked, so we can see which topics interest our readers. The legal basis is your consent, Art. 6(1)(a) GDPR. You can withdraw it at any time via the unsubscribe link in every newsletter or by emailing us; we then delete your address from the mailing list.",
        analyticsTitle: "7. Analytics with HubSpot (only with your consent)",
        analytics: "We use HubSpot, a service of HubSpot Ireland Limited, One Dockland Central, Guild Street, Dublin 1, Ireland (parent company: HubSpot, Inc., USA), as our CRM, for our newsletter and, if you agree, for website analytics. Our HubSpot account is hosted in HubSpot's EU data centre; we have concluded a data processing agreement with HubSpot. Transfers to the USA cannot be ruled out; HubSpot, Inc. participates in the EU-U.S. Data Privacy Framework.<br><br>Only after you click “Accept” in the cookie banner does this website load the HubSpot tracking code. It then sets the cookies <code>__hstc</code> (visitor identification, 6 months), <code>hubspotutk</code> (links visits to form submissions, 6 months), <code>__hssc</code> (session, 30 minutes) and <code>__hssrc</code> (detects a new session, until the browser is closed), and processes your IP address (also to identify the company network you visit from), pages viewed, time of visit, referring website or campaign, and device and browser details. We use this to understand how visitors find and use our website and, if you send us an enquiry, to see which pages you viewed beforehand. The legal basis is your consent, § 25(1) TDDDG and Art. 6(1)(a) GDPR. You can withdraw it at any time with effect for the future under “Cookie settings” in the footer of every page; the HubSpot cookies are then deleted. Further information: <a href=\"https://legal.hubspot.com/privacy-policy\" target=\"_blank\" rel=\"noopener\">HubSpot Privacy Policy</a>.",
        statsTitle: "8. Cloudflare: visitor statistics without cookies and domain redirects",
        stats: "To know how many people visit our website and which pages they read, we use Cloudflare Web Analytics, a service of Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA. Each page loads a small script from Cloudflare that, when the page is viewed, transmits the page address, the referring website, the time of the visit, load times and browser, operating system and device type. Cloudflare sets no cookies, stores nothing on your device and creates no user profiles; visits are counted only in aggregate and cannot be traced back to individual visitors. Your IP address is necessarily transmitted to Cloudflare when the script is loaded, but is not used for analytics or stored for that purpose. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest lies in measuring the reach of our website and improving its content. Data may be transferred to the USA; Cloudflare, Inc. participates in the EU-U.S. Data Privacy Framework, and we have concluded a data processing agreement with Cloudflare. You may object at any time (section 10); blocking scripts from static.cloudflareinsights.com in your browser also prevents the measurement. Further information: <a href=\"https://www.cloudflare.com/privacypolicy/\" target=\"_blank\" rel=\"noopener\">Cloudflare Privacy Policy</a>.<br><br>We also use Cloudflare to redirect our additional domains, such as miona-powders.de and flexcyclesolutions.com, to www.miona-powders.com. If you open one of these addresses, Cloudflare processes technically necessary data, in particular your IP address, the date and time of access, the address requested and information about your browser and operating system, in order to redirect you and to protect the service against attacks. If you go directly to www.miona-powders.com, no redirect via Cloudflare takes place. The legal basis is Art. 6(1)(f) GDPR; our legitimate interest lies in keeping our additional and former addresses reachable securely and reliably. The information above on transfers to the USA and on the data processing agreement applies here as well.",
        storageTitle: "9. Storage in your browser",
        storage: "Your language choice (German or English) and your cookie banner choice are stored in your browser's local storage so that the website remembers them on your next visit. This information never leaves your device. Storing it is necessary for the function you requested (§ 25(2) no. 2 TDDDG). You can delete it at any time in your browser settings.",
        rightsTitle: "10. Your rights",
        rights: "You have the right to access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18) and data portability (Art. 20). You may object at any time to processing based on Art. 6(1)(f) GDPR (Art. 21), and you may withdraw any consent at any time with effect for the future (Art. 7(3)). To exercise these rights, please contact <a href=\"mailto:info@miona-powders.com\">info@miona-powders.com</a>. You also have the right to lodge a complaint with a data protection supervisory authority, for example the Saxon Data Protection and Transparency Commissioner (Sächsische Datenschutz- und Transparenzbeauftragte).",
        updated: "As of December 2026"
      }
    }
  },

  de: {
    consent: {
      title: "Analyse-Cookies",
      text: "Mit Ihrer Einwilligung setzen wir Cookies von HubSpot ein, um zu verstehen, wie Besucher diese Website finden und nutzen, und um Ihre Besuche mit einer Anfrage zu verknüpfen, die Sie uns senden. Ohne Einwilligung werden keine Cookies gesetzt; wir zählen dann nur anonym und ohne Cookies die Seitenaufrufe (Cloudflare Web Analytics). Ihre Wahl können Sie jederzeit unter „Cookie-Einstellungen“ im Footer ändern. <a href=\"privacy.html#analytics\">Datenschutzerklärung</a>",
      accept: "Akzeptieren",
      decline: "Ablehnen"
    },
    nav: { knowledgeArticles: "Artikel", sub: { articles: "Pulverwissen zum Weiterlesen", electronics: "Elektronik und Pasten", jetting: "Binder Jetting", additive: "Additive Fertigung", beam: "Elektronenstrahl­schmelzen", direct: "Direktes Sintern", press: "Pressen und Sintern", lpbf: "Laserabsorption und Kennwerte", europe: "Rohstoffe und EU-Ziele", compare: "Energie, Absorption, Verfügbarkeit", faq: "Reinheit, Muster, Zertifikate, Preis" }, home: "Start", products: "Produkte", knowledge: "Wissen", knowledgeLpbf: "LPBF mit Infrarotlaser", knowledgeEurope: "Europäische Reststoffe", knowledgeCompare: "Mechanisch oder gasverdüst", knowledgeFaq: "Häufige Fragen", company: "Unternehmen", news: "Neuigkeiten", career: "Karriere", contact: "Kontakt" },
    common: {
      skip: "Zum Inhalt springen",
      readMore: "Mehr erfahren",
      viewGrades: "Pulverklassen ansehen",
      talkToUs: "Kontakt aufnehmen",
      requestQuote: "Angebot anfragen",
      printDatasheet: "Drucken / als PDF speichern",
      jumpTo: "Springen zu"
    },
    footer: {
      tagline: "Recyceltes Kupferpulver, konstruiert nach Korngröße.",
      explore: "Entdecken",
      company: "Unternehmen",
      legal: "Rechtliches",
      imprint: "Impressum",
      privacy: "Datenschutz",
      cookies: "Cookie-Einstellungen",
      newsletter: {
        title: "Newsletter",
        text: "Gelegentliche Neuigkeiten zu neuen Pulverklassen, Versuchen und Produktionskapazität. Kein Spam.",
        label: "E-Mail-Adresse",
        placeholder: "name@unternehmen.de",
        submit: "Abonnieren",
        consent: "Ich möchte den Newsletter von MIONA Powders per E-Mail erhalten. Ich kann mich jederzeit wieder abmelden. Details in der <a href=\"privacy.html#newsletter\">Datenschutzerklärung</a>.",
        error: "Bitte geben Sie eine gültige E-Mail-Adresse ein und setzen Sie das Häkchen.",
        success: "Fast geschafft: Bitte bestätigen Sie Ihre Anmeldung über den Link, den wir Ihnen gerade per E-Mail geschickt haben.",
        failed: "Die Anmeldung hat nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an info@miona-powders.com."
      },
      rights: "© 2026 MIONA Powders. Alle Rechte vorbehalten.",
      address: "Freiberg, Sachsen, Deutschland",
      supporters: "Supporter",
      project: "MIONA Powders geht aus dem EXIST-Forschungstransferprojekt FlexCycle Solutions an der TU Bergakademie Freiberg hervor.",
      funding: {
        eu: "Kofinanziert von der Europäischen Union",
        saxony: "Diese Maßnahme wird mitfinanziert durch Steuermittel auf der Grundlage des vom Sächsischen Landtag beschlossenen Haushaltes.",
        bmwe: "Gefördert durch das Bundesministerium für Wirtschaft und Energie aufgrund eines Beschlusses des Deutschen Bundestages",
        iart: "IART – Institut für Aufbereitungsmaschinen und Recyclingsystemtechnik"
      }
    },
    home: {
      eyebrow: "Deep-Tech · recyceltes Kupferpulver",
      title: "Von Schrott zu Pulver. Von Abfall zu Wert.",
      titleHtml: "Von Schrott zu Pulver.<br>Von Abfall zu Wert.",
      lede: "MIONA Powders macht aus dünnwandigen Kupferreststoffen Hochleistungspulver. Unser patentiertes Verfahren ist rein mechanisch — ohne Schmelzen, ohne Inertgas — und sortiert das Pulver in sechs Korngrößen-Klassen.",
      spectrumLabel: "Korngrößen-Spektrum",
      spectrumCta: "Alle sechs Klassen ansehen →",
      stats: [
        { value: "&gt;97%", label: "weniger Energie als Gasverdüsung" },
        { value: "&lt;100 °C", label: "Prozesstemperatur" },
        { value: "~2×", label: "Laserabsorption bei 1070 nm" },
        { value: "&gt;99,9%", label: "Kupferreinheit" }
      ],
      process: {
        eyebrow: "Der Prozess",
        title: "Mechanische Umwandlung statt Schmelzzerstäubung.",
        lede: "Herkömmliches Kupferpulver entsteht durch Aufschmelzen von Primär- oder Sekundärkupfer mit anschließender Verdüsung durch Gas oder Wasser — ein energieintensiver Weg. MIONA nimmt dünnwandige metallische Rückstände, die der Zielform bereits nahekommen, und verarbeitet sie mechanisch zu Pulver."
      },
      compare: {
        conventional: {
          title: "Konventionelle Zerstäubung",
          items: [
            "Beginnt bei Primär- oder Sekundärkupfer",
            "Schmilzt das Metall bei ~1085 °C und verdüst es, meist unter Inertgas",
            "9.000 kWh und mehr pro Tonne bei der Gasverdüsung",
            "Glatte, glänzende Partikel reflektieren Infrarotlaser"
          ]
        },
        flexycle: {
          title: "MIONA Process",
          items: [
            "Beginnt bei dünnwandigen Kupferreststoffen",
            "Kein Schmelzen — mechanische Zerkleinerung und Klassierung unter 100 °C",
            "Rund 650 kWh pro Tonne, ohne Inertgas",
            "Raue, verkugelte Partikel absorbieren Laserlicht und verklammern sich beim Pressen"
          ]
        }
      },
      applications: {
        title: "Wo MIONA-Pulver zum Einsatz kommt",
        items: [
          { title: "Additive Fertigung", desc: "MP-AM absorbiert etwa doppelt so viel Laserlicht bei 1070 nm wie gasverdüstes Pulver — für LPBF und DED auf gängigen Infrarot-Anlagen." },
          { title: "Pressen & Sintern", desc: "Raue Partikel verklammern sich zu hoher Grünfestigkeit, von Gleitlagern bis zu Strukturbauteilen." },
          { title: "Kaltgas­spritzen", desc: "Kupferbeschichtungen, etwa auf Aluminium-Stromschienen für die E-Mobilität. Eine raue Partikeloberfläche kann die Haftung verbessern." },
          { title: "Leistungs­elektronik", desc: "Feine Fraktionen als Ausgangsmaterial für kupferbasierte Sinterpasten, in Entwicklung mit Anwendern." }
        ]
      },
      gallery: {
        title: "Anwendungsbeispiele",
        lede: "Erste Bauteile aus unserem Pulver.",
        alts: ["Zwei Kupferplatten mit erhabenem IART-Schriftzug, per LPBF aus MIONA-Pulver gedruckt", "Mikroskopaufnahme der rauen Oberfläche eines per LPBF gedruckten Kupferbauteils, Maßstab 2000 µm", "Runde Kupferscheibe, aus MIONA-Pulver gesintert"],
        items: [
          "LPBF — gedruckte Kupferbauteile",
          "LPBF — Oberfläche eines gedruckten Bauteils",
          "Sintern — gesinterter Kupferkörper"
        ]
      },
      pair: {
        feedstock: { label: "Einsatzstoff", text: "dünnwandige Kupferreststoffe", alt: "Dünnwandige Kupferreststoffe" },
        powder: { label: "Ergebnis", text: "Kupferpulver", alt: "Kupferpulver" }
      },
      energy: {
        eyebrow: "Energiebedarf",
        title: "650 kWh pro Tonne. Schmelzrouten brauchen ein Vielfaches.",
        lede: "Nichts wird geschmolzen und kein Inertgas gebraucht — der mechanische Weg benötigt nur einen Bruchteil der Energie etablierter Pulverherstellung.",
        chartLabel: "Spezifischer Energiebedarf, kWh pro Tonne Kupferpulver",
        values: ["~650", "2.000–2.500", "~4.000", "9.000–166.000", "~25.000"],
        ticks: ["0", "5.000", "10.000", "15.000", "20.000", "25.000"],
        rows: [
          "MIONA, mechanisches Verfahren",
          "Wasserverdüsung",
          "Elektrolytisch hergestelltes Pulver",
          "Gasverdüsung (Spanne laut Literatur)",
          "Free-Fall-Hot-Gas-Atomisierung (N₂)"
        ],
        note: "Hellere Abschnitte zeigen eine Spanne. Die Spanne der Gasverdüsung reicht weit über das Diagramm hinaus. Quellen: Ehmsen et al., J. Manuf. Syst. 82 (2025); Cebula et al., Sustain. Mater. Technol. 33 (2022)."
      },
      cta: { title: "Fordern Sie ein auf Ihren Prozess abgestimmtes Muster an.", button: "Angebot anfragen" }
    },
    products: {
      eyebrow: "Produktpalette",
      title: "Sechs Klassen, ein Spektrum.",
      lede: "Jede MP-Klasse hat eine feste Position im Korngrößen-Spektrum unten — von ultrafeinem Sinterpulver bis zu breitem Press-Sinter-Granulat. Mehrere Klassen überschneiden sich im Korngrößenbereich, daher hat jede ihre eigene Zeile. Klasse anklicken, um zum Datenblatt zu springen.",
      spectrumHint: "Klasse anklicken für das vollständige Datenblatt",
      customFraction: "Sie benötigen eine andere Fraktion? Auf Anfrage klassieren wir auch individuelle Korngrößenfraktionen.",
      specLabels: {
        particleSize: "Korngröße",
        sphericity: "Sphärizität",
        morphology: "Morphologie",
        apparentDensity: "Schüttdichte",
        tapDensity: "Stampfdichte",
        bulkDensity: "Schüttdichte",
        specificSurface: "Spezifische Oberfläche",
        flowability: "Fließfähigkeit (Hall)",
        greenStrength: "Grünfestigkeit",
        absorption: "Laserabsorption (1070 nm)",
        copperContent: "Kupfergehalt",
        oxygenContent: "Sauerstoffgehalt",
        consolidationRoute: "Konsolidierungsroute",
        feedstock: "Einsatzstoff"
      },
      applicationsLabel: "Anwendungen",
      fcp20: {
        photoAlt: "Mikroskopaufnahme von MP-20-Partikeln",
        eyebrow: "Sintern &amp; Elektronik · ultrafein",
        tagline: "Ultrafeines Pulver für sinteraktive Elektronik.",
        desc: "MP-20 wird unterhalb von 20 µm klassiert und erreicht dadurch eine hohe spezifische Oberfläche — das ergibt hohe Sinteraktivität für leitfähige Pasten, Kontakte und feine Sinterstrukturen.",
        specs: {
          particleSize: "&lt;20 µm",
          sphericity: "&gt;0,9",
          specificSurface: "Hoch (BET)",
          tapDensity: "~3,8 g/cm³",
          copperContent: "&gt;99,9%",
          feedstock: "100% recycelt"
        },
        applications: "Elektronik, gesinterte Kontakte, leitfähige Pasten"
      },
      fcpbj: {
        photoAlt: "Mikroskopaufnahme von MP-BJ-Partikeln",
        eyebrow: "Additive Fertigung · Binder Jetting",
        tagline: "Feines sphärisches Pulver für Binder Jetting.",
        desc: "Für gleichmäßiges Recoating und hohe Gründichte beim Binder-Jetting-Druck klassiert, unterstützt MP-BJ feine Detailauflösung vor dem abschließenden Sinterschritt zur vollen Dichte.",
        specs: {
          particleSize: "20–45 µm",
          sphericity: "&gt;0,9",
          flowability: "~16 s/50 g",
          apparentDensity: "~4,5 g/cm³",
          copperContent: "&gt;99,9%",
          feedstock: "100% recycelt"
        },
        applications: "Binder Jetting, komplexe Geometrien, Serien-AM-Produktion"
      },
      fcpam: {
        photoAlt: "Mikroskopaufnahme von MP-AM-Partikeln",
        eyebrow: "Additive Fertigung · LPBF/DED",
        tagline: "Sphärisches Pulver für die Laserverarbeitung.",
        desc: "Verkugelt und rieselfähig ist MP-AM auf Laser Powder Bed Fusion und Directed Energy Deposition abgestimmt. Seine raue Oberfläche absorbiert etwa doppelt so viel Laserlicht bei 1070 nm wie gasverdüstes Pulver und erweitert so das Prozessfenster auf gängigen Infrarot-Anlagen.",
        specs: {
          particleSize: "20–63 µm",
          sphericity: "&gt;0,9",
          apparentDensity: "~4,0 g/cm³",
          tapDensity: "~4,8 g/cm³",
          flowability: "~14 s/50 g",
          copperContent: "&gt;99,9%",
          oxygenContent: "≤400 ppm",
          absorption: "~2× gasverdüst",
          feedstock: "100% recycelt"
        },
        applications: "LPBF von Reinkupfer-Bauteilen, DED, hochleitfähige Komponenten"
      },
      fcpebm: {
        photoAlt: "Mikroskopaufnahme von MP-EBM-Partikeln",
        eyebrow: "Additive Fertigung · Electron Beam Melting",
        tagline: "Gröberes sphärisches Pulver für die Elektronenstrahlverarbeitung.",
        desc: "Abgestimmt auf den größeren Strahlfleck und die Vakuumumgebung des Elektronenstrahlschmelzens (EBM), verbindet MP-EBM gute Fließfähigkeit mit reduziertem Feinanteil für eine stabile Pulverbett-Verteilung.",
        specs: {
          particleSize: "63–100 µm",
          sphericity: "&gt;0,9",
          apparentDensity: "~5,1 g/cm³",
          copperContent: "&gt;99,9%",
          feedstock: "100% recycelt"
        },
        applications: "EBM von Kupferbauteilen, hochleitfähige Komponenten"
      },
      fcpsi: {
        photoAlt: "Mikroskopaufnahme von MP-Si-Partikeln",
        eyebrow: "Sintern · SPS &amp; drucklos",
        tagline: "Entwickelt für Spark-Plasma- und drucklose Sinterung.",
        desc: "MP-Si ist auf die direkte Verdichtung mittels Spark-Plasma-Sintern (SPS) oder drucklosem Sintern abgestimmt und erreicht hohe Dichten ohne separaten Pressschritt.",
        specs: {
          particleSize: "45–150 µm",
          sphericity: "&gt;0,9",
          consolidationRoute: "SPS / drucklose Sinterung",
          apparentDensity: "~4,0 g/cm³",
          greenStrength: "90 % von wasserverdüstem Pulver",
          flowability: "Hoch",
          copperContent: "&gt;99,9%",
          feedstock: "100% recycelt"
        },
        applications: "SPS-verdichtete Bauteile, drucklos gesinterte Komponenten, Funktionsbauteile"
      },
      fcppm: {
        photoAlt: "Mikroskopaufnahme von MP-PM-Partikeln",
        eyebrow: "Pulvermetallurgie · Pressen &amp; Sintern",
        tagline: "Raue Oberfläche für hohe Grünfestigkeit.",
        desc: "Die rauen Partikeloberflächen von MP-PM verklammern sich unter Druck und ergeben feste Grünlinge für klassische Press-Sinter-Verfahren — in ersten Versuchen 90 % der Grünfestigkeit von wasserverdüstem Pulver. Die breiteste der sechs Klassen, für allgemeine pulvermetallurgische Anwendungen ohne engen prozessspezifischen Schnitt.",
        specs: {
          particleSize: "20–150 µm",
          sphericity: "&gt;0,9",
          morphology: "Rau, verkugelt",
          apparentDensity: "~2,6 g/cm³",
          greenStrength: "90 % von wasserverdüstem Pulver",
          copperContent: "&gt;99,9%",
          feedstock: "100% recycelt"
        },
        applications: "Press-Sinter-Bauteile, Lager, Strukturbauteile"
      }
    },
    prod: {
      g20: {
        code: "MP-20",
        title: "Feines Kupferpulver für Elektronik und Pasten: MP-20",
        answer: "MP-20 ist ein feines Kupferpulver unter 20 µm für leitfähige Pasten, gesinterte Kontakte und feine Sinterstrukturen. Miona Powders stellt es aus industriellen Reststoffen der Elektronikindustrie her, rein mechanisch und ohne Einschmelzen.",
        aboutTitle: "Feine Partikel zum Sintern",
        p1: "Feine Partikel haben im Verhältnis zur Masse eine große Oberfläche. Das begünstigt das Sintern und ermöglicht dünne Schichten und kleine Strukturen.",
        p2: "Die Herstellung braucht rund 650 kWh pro Tonne. Das sind bis zu 97 % weniger Energie als bei der Gasverdüsung.",
        note: "Mit „Zu prüfen“ markierte Werte sind Ziel- oder Näherungswerte ohne veröffentlichte Messung. Mit „offen“ markierte Werte sind noch nicht veröffentlicht.",
        tables: {
          spec: {
            cols: ["Wert"],
            rows: [
              ["Korngrößenbereich", "Zu prüfen", "< 20 µm"],
              ["Kupfergehalt", "Zu prüfen", "> 99,9 %"],
              ["Sauerstoffgehalt", "Zu prüfen", "offen"],
              ["D10 / D50 / D90", "Zu prüfen", "offen"],
              ["Sphärizität", "Zu prüfen", "> 0,9"],
              ["Spezifische Oberfläche (BET)", "Zu prüfen", "offen"],
              ["Fülldichte", "Zu prüfen", "offen"],
              ["Klopfdichte", "Zu prüfen", "~ 3,8 g/cm³"]
            ]
          }
        }
      },
      bj: {
        code: "MP-BJ",
        title: "Kupferpulver für Binder Jetting: MP-BJ",
        answer: "MP-BJ ist ein Kupferpulver im Korngrößenbereich 20–45 µm für Binder Jetting. Miona Powders stellt es aus industriellen Reststoffen der Elektronikindustrie her, rein mechanisch und ohne Einschmelzen.",
        aboutTitle: "Erst drucken, dann sintern",
        p1: "Beim Binder Jetting verbindet ein Binder das Pulver Schicht für Schicht, danach wird das Bauteil gesintert. Das Verfahren kommt ohne Laser aus, die Reflexion von Kupfer spielt beim Drucken also keine Rolle. Wichtig sind eine gleichmäßige Pulverschicht und gutes Sinterverhalten.",
        p2: "Die Herstellung braucht rund 650 kWh pro Tonne. Das sind bis zu 97 % weniger Energie als bei der Gasverdüsung.",
        note: "Mit „Zu prüfen“ markierte Werte sind Ziel- oder Näherungswerte ohne veröffentlichte Messung. Mit „offen“ markierte Werte sind noch nicht veröffentlicht.",
        tables: {
          spec: {
            cols: ["Wert"],
            rows: [
              ["Korngrößenbereich", "Zu prüfen", "20–45 µm"],
              ["Kupfergehalt", "Zu prüfen", "> 99,9 %"],
              ["Sauerstoffgehalt", "Zu prüfen", "offen"],
              ["D10 / D50 / D90", "Zu prüfen", "offen"],
              ["Sphärizität", "Zu prüfen", "> 0,9"],
              ["Fülldichte", "Zu prüfen", "~ 4,5 g/cm³"],
              ["Klopfdichte", "Zu prüfen", "offen"],
              ["Fließrate (Hall)", "Zu prüfen", "~ 16 s/50 g"],
              ["Dichte nach dem Sintern", "Zu prüfen", "offen"]
            ]
          }
        }
      },
      ebm: {
        code: "MP-EBM",
        title: "Kupferpulver für Elektronenstrahlschmelzen: MP-EBM",
        answer: "MP-EBM ist ein Kupferpulver im Korngrößenbereich 63–100 µm für das Elektronenstrahlschmelzen (EBM). Es enthält mindestens 99,95 % Kupfer. Miona Powders stellt es aus industriellen Reststoffen der Elektronikindustrie her, rein mechanisch und ohne Einschmelzen.",
        aboutTitle: "Gröberes Pulver für den Elektronenstrahl",
        p1: "Beim Elektronenstrahlschmelzen schmilzt ein Elektronenstrahl das Pulver im Vakuum. Das Verfahren hängt deshalb nicht davon ab, wie viel Laserlicht Kupfer absorbiert. Es arbeitet meist mit gröberem Pulver als Laser Powder Bed Fusion.",
        p2: "Die Herstellung braucht rund 650 kWh pro Tonne. Das sind bis zu 97 % weniger Energie als bei der Gasverdüsung.",
        note: "Vorläufige Werte aus dem Datenblatt MP-AM Cu (H), Klasse 63/100, gemessen an Labor- und Pilotchargen an der TU Bergakademie Freiberg. Werte für Bauteile aus dem Elektronenstrahlschmelzen veröffentlichen wir noch nicht.",
        tables: {
          spec: {
            cols: ["Wert"],
            rows: [
              ["Kupfergehalt", "Elektrogravimetrie", "≥ 99,95 %"],
              ["Sauerstoffgehalt", "Trägergas-Heißextraktion", "0,02–0,04 %"],
              ["Andere Elemente, Summe", "ICP-OES", "≤ 0,03 %"],
              ["Korngrößenbereich", "Luftstrahlsiebung", "63–100 µm"],
              ["D10 / D50 / D90", "ISO 13322-2", "65 / 81 / 104 µm"],
              ["Sphärizität", "ISO 13322-2", "0,9"],
              ["Fülldichte", "ISO 3923-1", "3,85 g/cm³"],
              ["Klopfdichte", "ISO 3953", "4,4 g/cm³"],
              ["Hausner-Faktor", "Berechnet", "1,14"],
              ["Fließrate (Hall)", "ISO 4490", "17 s/50 g"]
            ]
          }
        }
      },
      si: {
        code: "MP-Si",
        title: "Kupferpulver zum direkten Sintern: MP-Si",
        answer: "MP-Si ist ein Kupferpulver im Korngrößenbereich 45–150 µm für Spark Plasma Sintering (SPS) und druckloses Sintern. SPS-Proben aus unserem Pulver erreichen 98,9 % relative Dichte und 95 % IACS. Miona Powders stellt es aus industriellen Reststoffen der Elektronikindustrie her, rein mechanisch und ohne Einschmelzen.",
        aboutTitle: "Sintern ohne eigenen Pressschritt",
        p1: "Beim Spark Plasma Sintering wirken Druck und elektrischer Strom gleichzeitig auf das Pulver und verdichten es direkt. Beim drucklosen Sintern verdichtet sich das lose Pulver allein durch Wärme.",
        p2: "Die Herstellung braucht rund 650 kWh pro Tonne. Das sind bis zu 97 % weniger Energie als bei der Gasverdüsung.",
        note: "Vorläufige Werte aus dem Datenblatt MP-PM Cu: Pulverwerte der Klasse 45/150, Sinterwerte von SPS-Proben. Gemessen an Labor- und Pilotchargen an der TU Bergakademie Freiberg und der TU Chemnitz, einige Pulverwerte sind berechnet. Werte zum drucklosen Sintern veröffentlichen wir noch nicht.",
        tables: {
          spsValues: {
            cols: ["Wert"],
            rows: [
              ["Relative Dichte", "Archimedes", "98,9 %"],
              ["Härte", "Vickers", "58 HV 0,3"],
              ["Elektrische Leitfähigkeit", "–", "55,2 MS/m"],
              ["Leitfähigkeit in % IACS", "Berechnet", "95 %"],
              ["Dehngrenze Rp0,2", "Mini-Zugversuch", "94 MPa"],
              ["Zugfestigkeit Rm", "Mini-Zugversuch", "146 MPa"],
              ["Gleichmaßdehnung Ag", "Mini-Zugversuch", "7 %"]
            ]
          },
          spec: {
            cols: ["Wert"],
            rows: [
              ["Kupfergehalt", "Elektrogravimetrie", "> 99,7 %"],
              ["Korngrößenbereich", "Luftstrahlsiebung", "45–150 µm"],
              ["D10 / D50 / D90", "ISO 13322-2", "78 / 115 / 151 µm"],
              ["SPAN (D90 − D10) / D50", "ISO 13322-2", "0,63"],
              ["Sphärizität", "ISO 13322-2", "> 0,9"],
              ["Fülldichte", "ISO 3923-1", "3,8 g/cm³"],
              ["Klopfdichte", "ISO 3953", "4,4 g/cm³"],
              ["Hausner-Faktor", "Berechnet", "1,16"],
              ["Fließrate (Hall)", "ISO 4490", "17,5 s/50 g"],
              ["Pyknometerdichte", "Gaspyknometrie", "8,89 g/cm³"]
            ]
          }
        }
      },
      common: {
        value: "Wert",
        check: "Zu prüfen",
        open: "offen",
        draft: "Entwurf: Werte werden noch vom Team geprüft",
        linkPlain: "Alle Kennwerte",
        nav20: "MP-20 für Elektronik und Pasten",
        navBj: "MP-BJ für Binder Jetting",
        navEbm: "MP-EBM für Elektronenstrahlschmelzen",
        navSi: "MP-Si zum direkten Sintern",
        spsValues: "Eigenschaften nach dem Spark Plasma Sintering",
        pdf: "Datenblatt (PDF, Englisch)",
        cta: "Anforderungen besprechen",
        prop: "Eigenschaft",
        method: "Methode",
        spec: "Pulverkennwerte",
        state: "Wofür die Werte stehen",
        link: "Alle Kennwerte und Datenblatt",
        navAm: "MP-AM für additive Fertigung",
        navPm: "MP-PM zum Pressen und Sintern",
        sintered: "Eigenschaften nach dem Sintern"
      },
      am: {
        code: "MP-AM Cu (H)",
        title: "Kupferpulver für die additive Fertigung: MP-AM",
        answer: "MP-AM Cu (H) ist ein sphärisches Kupferpulver für additive Fertigung und Pulvermetallurgie. Es gibt zwei Klassen, 20–63 µm und 63–100 µm. Das Pulver enthält mindestens 99,95 % Kupfer und absorbiert 50 % des Laserlichts bei 1.070 nm. Miona Powders stellt es aus industriellen Reststoffen der Elektronikindustrie her, rein mechanisch und ohne Einschmelzen.",
        aboutTitle: "Zwei Klassen für verschiedene Verfahren",
        p1: "Die Klasse 20/63 deckt den üblichen Korngrößenbereich für Laser Powder Bed Fusion (LPBF) ab. Die Klasse 63/100 ist gröber und passt zu Verfahren mit größeren Partikeln, etwa Directed Energy Deposition (DED).",
        p2: "Die Herstellung braucht rund 650 kWh pro Tonne. Das sind bis zu 97 % weniger Energie als bei der Gasverdüsung.",
        alt: "Zwei Häufchen MP-AM-Kupferpulver auf weißer Fläche",
        caption: "Pulver MP-AM Cu (H)",
        note: "Typische Werte, gemessen an Labor- und Pilotchargen an der TU Bergakademie Freiberg. Das Datenblatt ist vorläufig, die Qualifizierung im Produktionsmaßstab läuft.",
        tables: {
          spec: {
            cols: ["Klasse 20/63", "Klasse 63/100"],
            rows: [
              ["Kupfergehalt", "Elektrogravimetrie", "≥ 99,95 %", "≥ 99,95 %"],
              ["Sauerstoffgehalt", "Trägergas-Heißextraktion", "0,02–0,04 %", "0,02–0,04 %"],
              ["Andere Elemente, Summe", "ICP-OES", "≤ 0,03 %", "≤ 0,03 %"],
              ["Korngrößenbereich", "Luftstrahlsiebung", "20–63 µm", "63–100 µm"],
              ["D10 / D50 / D90", "ISO 13322-2", "36 / 49 / 64 µm", "65 / 81 / 104 µm"],
              ["Sphärizität", "ISO 13322-2", "0,9", "0,9"],
              ["Fülldichte", "ISO 3923-1", "4,02 g/cm³", "3,85 g/cm³"],
              ["Klopfdichte", "ISO 3953", "4,8 g/cm³", "4,4 g/cm³"],
              ["Hausner-Faktor", "Berechnet", "1,20", "1,14"],
              ["Fließrate (Hall)", "ISO 4490", "15,5 s/50 g", "17 s/50 g"]
            ]
          }
        }
      },
      pm: {
        code: "MP-PM Cu",
        title: "Kupferpulver zum Pressen und Sintern: MP-PM",
        answer: "MP-PM Cu ist ein Kupferpulver zum Pressen und Sintern in den Klassen 20–100 µm und 45–150 µm. Gesinterte Proben erreichen nach dem Kaltpressen 92 % IACS, nach dem Spark Plasma Sintering 95 % IACS. Miona Powders stellt es aus industriellen Reststoffen der Elektronikindustrie her, rein mechanisch und ohne Einschmelzen.",
        aboutTitle: "Verhalten beim Pressen und Sintern",
        p1: "Das Pulver lässt sich besser verdichten als sphärisches, gasverdüstes Kupfer. Kaltpressen bei 500 MPa ergibt eine relative Gründichte von etwa 88 %, und beim Sintern schwinden die Teile um weniger als 1 %.",
        p2: "Nach dem Spark Plasma Sintering ist das Gefüge feiner als bei gasverdüstem Pulver. Das ergibt eine höhere Härte und Dehngrenze. Die Grünfestigkeit erreicht 90 % des Werts von wasserverdüstem Kupfer.",
        alt: "Elektronenmikroskopie rundlicher MP-PM-Kupferpartikel, Maßstab 100 µm",
        caption: "Pulver MP-PM Cu, REM bei 432×, IEC TU Bergakademie Freiberg",
        note: "Typische Werte, gemessen an Labor- und Pilotchargen an der TU Bergakademie Freiberg und der TU Chemnitz, einige Pulverwerte sind berechnet. Das Datenblatt ist vorläufig, die Qualifizierung im Produktionsmaßstab läuft.",
        tables: {
          sintered: {
            cols: ["Kaltgepresst + gesintert", "Spark Plasma Sintering"],
            rows: [
              ["Relative Dichte", "Archimedes", "94,4 %", "98,9 %"],
              ["Härte", "Vickers", "42 HV 0,3", "58 HV 0,3"],
              ["Elektrische Leitfähigkeit", "–", "53,5 MS/m", "55,2 MS/m"],
              ["Leitfähigkeit in % IACS", "Berechnet", "92 %", "95 %"],
              ["Dehngrenze Rp0,2", "Mini-Zugversuch", "62 MPa", "94 MPa"],
              ["Dehngrenze Rp0,02", "Mini-Zugversuch", "44 MPa", "63 MPa"],
              ["Zugfestigkeit Rm", "Mini-Zugversuch", "100 MPa", "146 MPa"],
              ["Gleichmaßdehnung Ag", "Mini-Zugversuch", "5 %", "7 %"],
              ["E-Modul", "Mini-Zugversuch", "108 GPa", "108 GPa"]
            ]
          },
          spec: {
            cols: ["Klasse 20/100", "Klasse 45/150"],
            rows: [
              ["Kupfergehalt", "Elektrogravimetrie", "> 99,7 %", "> 99,7 %"],
              ["Korngrößenbereich", "Luftstrahlsiebung", "20–100 µm", "45–150 µm"],
              ["D10 / D50 / D90", "ISO 13322-2", "42 / 70 / 101 µm", "78 / 115 / 151 µm"],
              ["SPAN (D90 − D10) / D50", "ISO 13322-2", "0,84", "0,63"],
              ["Sphärizität", "ISO 13322-2", "> 0,9", "> 0,9"],
              ["Fülldichte", "ISO 3923-1", "4,0 g/cm³", "3,8 g/cm³"],
              ["Klopfdichte", "ISO 3953", "4,56 g/cm³", "4,4 g/cm³"],
              ["Hausner-Faktor", "Berechnet", "1,14", "1,16"],
              ["Fließrate (Hall)", "ISO 4490", "16 s/50 g", "17,5 s/50 g"],
              ["Pyknometerdichte", "Gaspyknometrie", "8,89 g/cm³", "8,89 g/cm³"],
              ["Grünfestigkeit ggü. wasserverdüstem Kupfer", "–", "90 %", "90 %"]
            ]
          }
        }
      }
    },
    know: {
      articles: { basics: "Grundlagen", title: "Artikel", label: "Artikel", contents: "In diesem Artikel" },
      "more": "Mehr zum Thema",
      "cta": {
        "title": "Fragen zu einer Anwendung?",
        "button": "Anforderungen besprechen"
      },
      "hub": {
        "eyebrow": "Wissen",
        "title": "Welches Kupferpulver passt zu Ihrem Prozess?",
        "lede": "Zwei Pulver mit gleicher Reinheit können sich im Laser, in der Presse und im Ofen ganz unterschiedlich verhalten. Hier steht, welche Kennwerte den Unterschied verraten, wie unser Pulver abschneidet und wann ein anderes die bessere Wahl ist.",
        "links": {
          "lpbf": [
            "Kupferpulver für LPBF mit Infrarotlaser",
            "Gasverdüstes Kupferpulver nimmt 18 % des Infrarotlichts auf, MP-AM 50 %. Was das beim Drucken ändert und was noch offen ist."
          ],
          "europe": [
            "Kupferpulver aus europäischen Reststoffen",
            "Bis 2030 soll ein Viertel des EU-Verbrauchs an strategischen Rohstoffen aus Recycling stammen. Was Kupferpulver aus Sachsen dazu beitragen kann."
          ],
          "compare": [
            "Mechanisch hergestellt oder gasverdüst",
            "650 statt bis zu 20.000 kWh pro Tonne sprechen für den mechanischen Weg. Wann gasverdüstes Pulver trotzdem die bessere Wahl ist."
          ],
          "faq": [
            "Häufige Fragen",
            "Kann man das Pulver schon bestellen, und gibt es Zertifikate? Kurze Antworten, auch auf unbequeme Fragen."
          ]
        }
      },
      "europe": {
        "eyebrow": "Rohstoffe · Europa",
        "title": "Kupferpulver aus europäischen Reststoffen",
        "answer": "Die EU stuft Kupfer als strategischen Rohstoff ein. Miona Powders stellt Kupferpulver in Sachsen her, aus regionalen industriellen Reststoffen der Elektronikindustrie, rein mechanisch und ohne Einschmelzen. Material, das schon hier ist, bleibt hier und wird zu Pulver für additive Fertigung und Sintern.",
        "why": [
          "Warum die Herkunft von Kupfer zählt",
          [
            "Die Europäische Kommission führt Kupfer als strategischen Rohstoff [1]. Es gehört damit zu den Materialien, die für Energie-, Digital- und Verteidigungstechnik besonders wichtig sind.",
            "Für diese Rohstoffe setzt der Critical Raw Materials Act Ziele bis 2030: Mindestens 25 % des jährlichen EU-Verbrauchs sollen aus Recycling stammen, mindestens 40 % in der EU verarbeitet werden und höchstens 65 % aus einem einzelnen Drittstaat kommen [2].",
            "Im Einkauf geht es bei der Herkunft damit nicht nur um den Preis, sondern auch um Versorgungssicherheit."
          ]
        ],
        "table": {
          "title": "EU-Ziele bis 2030",
          "lede": "Richtwerte des Critical Raw Materials Act für strategische Rohstoffe, als Anteil am jährlichen EU-Verbrauch [2].",
          "head": [
            "Stufe",
            "Richtwert",
            "Anteil"
          ],
          "rows": [
            [
              "Abbau in der EU",
              "mindestens",
              "10 %"
            ],
            [
              "Verarbeitung in der EU",
              "mindestens",
              "40 %"
            ],
            [
              "Recycling in der EU",
              "mindestens",
              "25 %"
            ],
            [
              "Aus einem Drittstaat",
              "höchstens",
              "65 %"
            ]
          ]
        },
        "how": [
          "Was wir beitragen",
          [
            "Unser Ausgangsmaterial sind industrielle Reststoffe der Elektronikindustrie aus der Region. Daraus stellen wir direkt Kupferpulver her, ohne erneutes Einschmelzen. Das braucht rund 650 kWh pro Tonne, gegenüber bis zu 20.000 kWh pro Tonne bei der Gasverdüsung.",
            "Entwickelt wurde das Verfahren an der TU Bergakademie Freiberg. Die Pilotanlage entsteht auf dem CircEcon-Campus in der Lausitz, ebenfalls in Sachsen."
          ]
        ],
        "limits": [
          "Was wir noch nicht versprechen können",
          [
            "Wir sind in der Pilotphase. Unsere Mengen sind klein und ersetzen keine etablierte Lieferkette. Auch zertifizierte Herkunftsnachweise und einen CO₂-Fußabdruck pro Produkt gibt es noch nicht.",
            "Spielt die Herkunft im Einkauf eine Rolle, interessiert uns, welche Nachweise gebraucht werden. Unsere Qualitätsdokumentation bauen wir gerade auf."
          ]
        ],
        "sources": "[1] Europäische Kommission, <a href=\"https://single-market-economy.ec.europa.eu/sectors/raw-materials/areas-specific-interest/critical-raw-materials_en\" target=\"_blank\" rel=\"noopener\">Critical raw materials</a>. [2] Europäische Kommission, <a href=\"https://single-market-economy.ec.europa.eu/sectors/raw-materials/areas-specific-interest/critical-raw-materials/critical-raw-materials-act_en\" target=\"_blank\" rel=\"noopener\">Critical Raw Materials Act</a>. Energie: Ehmsen et al., J. Manuf. Syst. 82 (2025); Cebula et al., Sustain. Mater. Technol. 33 (2022). Eigene Angaben: Miona Powders."
      },
      "compare": {
        "eyebrow": "Herstellungswege",
        "title": "Kupferpulver: mechanisch hergestellt oder gasverdüst",
        "answer": "Gasverdüstes Kupferpulver entsteht aus geschmolzenem Kupfer und ist in Serienqualität verfügbar. Miona Powders stellt Kupferpulver mechanisch aus Reststoffen her, bei unter 100 °C. Das braucht bis zu 97 % weniger Energie, und das Pulver absorbiert mehr Infrarot-Laserlicht. Es ist allerdings noch in der Pilotphase.",
        "table": {
          "title": "Beide Wege nebeneinander",
          "lede": "Kupferpulver für die additive Fertigung. Unsere Werte sind typische Werte aus Labor- und Pilotchargen.",
          "head": [
            "Eigenschaft",
            "Miona Powders",
            "Gasverdüst"
          ],
          "rows": [
            [
              "Ausgangsmaterial",
              "Industrielle Reststoffe",
              "Kupferschmelze"
            ],
            [
              "Einschmelzen",
              "Nein, unter 100 °C",
              "Ja, über 1.085 °C"
            ],
            [
              "Inertgas",
              "Nicht nötig",
              "Üblich"
            ],
            [
              "Energie pro Tonne",
              "~ 650 kWh",
              "bis zu 20.000 kWh"
            ],
            [
              "Absorption bei 1.070 nm",
              "50 %",
              "18 %"
            ],
            [
              "Sphärizität",
              "0,9",
              "Typisch sehr hoch"
            ],
            [
              "Verfügbarkeit",
              "Pilotphase",
              "Serienprodukt"
            ]
          ]
        },
        "ours": [
          "Wann sich unser Pulver lohnt",
          [
            "Bei Infrarotlasern um 1.070 nm, weil mehr Licht im Pulver ankommt. Beim Pressen und Sintern, weil MP-PM in unseren Messungen 90 % der Grünfestigkeit von wasserverdüstem Kupfer erreicht. Und überall dort, wo der Energieaufwand für ein Material zählt."
          ]
        ],
        "gas": [
          "Wann gasverdüstes Pulver die bessere Wahl ist",
          [
            "Wenn sofort große Mengen gebraucht werden oder ein Pulver, das für den Prozess schon qualifiziert ist. Läuft eine Anlage mit grünem oder blauem Laser bereits stabil mit etabliertem Pulver, fällt auch der Absorptionsvorteil weniger ins Gewicht."
          ]
        ],
        "sinter": [
          "Was unser Pulver nach dem Sintern erreicht",
          [
            "Unser Pulver zum Pressen und Sintern, MP-PM, ist im gesinterten Zustand schon vermessen. Nach dem Spark Plasma Sintering erreicht es eine relative Dichte von 98,9 % und eine elektrische Leitfähigkeit von 95 % IACS. Nach Kaltpressen und Sintern sind es 94,4 % und 92 % IACS.",
            "Für LPBF-Bauteile haben wir noch keine belastbaren Werte."
          ]
        ],
        "sources": "Energie: Ehmsen et al., J. Manuf. Syst. 82 (2025); Cebula et al., Sustain. Mater. Technol. 33 (2022). Die Angaben in der Literatur schwanken je nach Anlage und Gas stark. Eigene Daten: Miona Powders, vorläufige Datenblätter MP-AM Cu (H) und MP-PM Cu, Dezember 2026. Absorption gemessen mit UV/Vis-Spektroskopie, Leitfähigkeit in % IACS berechnet."
      },
      "faq": {
        "eyebrow": "Wissen",
        "title": "Häufige Fragen zu unserem Kupferpulver",
        "answer": "Kurze Antworten zu Pulver, Herstellung und Bestellung. Alle Zahlen sind typische Werte aus Labor- und Pilotchargen.",
        "groups": [
          [
            "Pulver",
            [
              [
                "Für welche Verfahren ist das Pulver gedacht?",
                "Für die additive Fertigung (LPBF, DED, Binder Jetting, Elektronenstrahlschmelzen) und zum Pressen und Sintern. Die Klassen unterscheiden sich vor allem in der Korngröße, von unter 20 bis 150 µm."
              ],
              [
                "Wie rein ist das Kupferpulver?",
                "Bei MP-AM messen wir mindestens 99,95 % Kupfer und 0,02 bis 0,04 % Sauerstoff. Bei MP-PM liegt der Kupfergehalt über 99,7 %."
              ],
              [
                "Wie gut absorbiert das Pulver Laserlicht?",
                "MP-AM absorbiert bei 1.070 nm 50 % des Lichts, ein gasverdüstes Referenzpulver 18 %. Gemessen mit UV/Vis-Spektroskopie."
              ],
              [
                "Welche elektrische Leitfähigkeit ist erreichbar?",
                "Proben aus MP-PM erreichen nach dem Spark Plasma Sintering 95 % IACS, nach Kaltpressen und Sintern 92 % IACS. Für LPBF-Bauteile haben wir noch keine belastbaren Werte."
              ]
            ]
          ],
          [
            "Herstellung",
            [
              [
                "Woraus besteht das Pulver?",
                "Aus industriellen Reststoffen der Elektronikindustrie, rein mechanisch aufbereitet und ohne Einschmelzen."
              ],
              [
                "Wie viel Energie braucht die Herstellung?",
                "Rund 650 kWh pro Tonne, gegenüber bis zu 20.000 kWh pro Tonne bei der Gasverdüsung. Das sind bis zu 97 % weniger."
              ],
              [
                "Wo wird produziert?",
                "In Sachsen. Entwickelt wurde das Verfahren an der TU Bergakademie Freiberg, die Pilotanlage entsteht auf dem CircEcon-Campus in der Lausitz."
              ],
              [
                "Ist Miona Powders dasselbe wie FlexCycle Solutions?",
                "Ja. FlexCycle Solutions heißt das Forschungstransferprojekt an der TU Bergakademie Freiberg, aus dem Miona Powders hervorgeht."
              ]
            ]
          ],
          [
            "Bestellung",
            [
              [
                "Kann man das Pulver schon bestellen?",
                "Als Serienprodukt noch nicht. Wir sind in der Pilotphase und besprechen Testmengen individuell."
              ],
              [
                "Gibt es Zertifikate für jede Charge?",
                "Noch nicht. Es gibt vorläufige Datenblätter. Welche Nachweise gebraucht werden, hilft uns bei der Planung, denn unsere Qualitätsdokumentation bauen wir gerade auf."
              ],
              [
                "Was kostet das Pulver?",
                "Das hängt von Klasse, Menge und Anforderungen ab. Über Preise sprechen wir persönlich."
              ],
              [
                "Was gehört in eine Anfrage?",
                "Verfahren, Anlage, gewünschte Korngröße und die Eigenschaften, auf die es am meisten ankommt."
              ]
            ]
          ]
        ]
      }
    },
    lpbf: {
      "eyebrow": "Additive Fertigung · LPBF",
      "title": "Kupferpulver für LPBF mit Infrarotlaser",
      "answer": "Kupfer reflektiert mehr als 95 % des infraroten Laserlichts und lässt sich auf gängigen LPBF-Anlagen deshalb nur schwer aufschmelzen. MP-AM, das Kupferpulver von Miona Powders für die additive Fertigung, absorbiert bei 1.070 nm 50 % des Lichts. Ein gasverdüstes Referenzpulver kommt auf 18 %. Hergestellt wird MP-AM aus industriellen Reststoffen der Elektronikindustrie, rein mechanisch und ohne Einschmelzen.",
      "why": {
        "title": "Warum Kupfer schwer zu drucken ist",
        "p1": "Viele Anlagen für Laser Powder Bed Fusion (LPBF) arbeiten mit Infrarotlasern bei Wellenlängen um 1.070 nm. In diesem Bereich reflektiert Kupfer den größten Teil des Lichts: Bei 1.064 nm wird eine Reflexion von mehr als 95 % angegeben [1]. Zum Aufschmelzen bleibt nur ein kleiner Teil der Laserleistung.",
        "p2": "Dazu leitet Kupfer Wärme sehr gut. Die Energie, die im Material ankommt, fließt schnell aus dem Schmelzbad ab. Die Folge können unvollständiges Aufschmelzen und Poren im Bauteil sein.",
        "p3": "Es gibt zwei Wege, damit umzugehen. Grüne und blaue Laser werden von Kupfer besser absorbiert [1], setzen aber eine Anlage mit einem solchen Laser voraus. Der andere Weg ist ein Pulver, das mehr Infrarotlicht aufnimmt. Hier setzt MP-AM an."
      },
      "abs": {
        "title": "Absorption bei 1.070 nm im Vergleich",
        "chart": "Absorbierter Anteil des Laserlichts bei 1.070 nm",
        "rows": [
          "MP-AM Cu (H)",
          "Gasverdüstes Kupfer (Referenz)"
        ],
        "values": [
          "50 %",
          "18 %"
        ],
        "note": "Gemessen mit UV/Vis-Spektroskopie am Pulver. Typische Werte aus Labor- und Pilotchargen an der TU Bergakademie Freiberg.",
        "p": "MP-AM nimmt in dieser Messung rund 2,8-mal so viel Licht auf wie die gasverdüste Referenz. Damit kommt mehr Laserleistung im Pulver an. Absorption allein ergibt aber noch kein dichtes Bauteil: Laserleistung, Scangeschwindigkeit und Schichtdicke müssen weiterhin auf Anlage und Pulver abgestimmt werden."
      },
      "data": {
        "title": "Kennwerte von MP-AM",
        "lede": "Vorläufige Werte für die Fraktion 20–63 µm, die für LPBF vorgesehen ist.",
        "head": [
          "Eigenschaft",
          "Verfahren",
          "Wert"
        ],
        "rows": [
          [
            "Kupfergehalt",
            "Elektrogravimetrie",
            "≥ 99,95 %"
          ],
          [
            "Sauerstoffgehalt",
            "Trägergas-Heißextraktion",
            "0,02–0,04 %"
          ],
          [
            "Korngröße D10 / D50 / D90",
            "ISO 13322-2",
            "36 / 49 / 64 µm"
          ],
          [
            "Sphärizität",
            "ISO 13322-2",
            "0,9"
          ],
          [
            "Schüttdichte",
            "ISO 3923-1",
            "4,02 g/cm³"
          ],
          [
            "Klopfdichte",
            "ISO 3953",
            "4,8 g/cm³"
          ],
          [
            "Fließfähigkeit (Hall)",
            "ISO 4490",
            "15,5 s/50 g"
          ],
          [
            "Absorption bei 1.070 nm",
            "UV/Vis-Spektroskopie",
            "50 %"
          ]
        ],
        "note": "Typische Werte aus Labor- und Pilotchargen. Die Qualifizierung im Produktionsmaßstab läuft.",
        "link": "MP-AM im Produktprogramm"
      },
      "status": {
        "title": "Wo wir stehen",
        "p1": "Erste Bauteile wurden per LPBF aus unserem Pulver gedruckt. Dichte und elektrische Leitfähigkeit gedruckter Teile veröffentlichen wir noch nicht, weil uns dazu belastbare Werte fehlen. Sobald sie gemessen sind, stehen sie hier.",
        "p2": "Das Verfahren ist auf Technologie-Reifegrad (TRL) 5, die Pilotlinie bereiten wir vor. Für LPBF suchen wir Pilotpartner, die das Pulver auf der eigenen Anlage testen und uns sagen, auf welche Eigenschaften es ihnen ankommt.",
        "alt": "Zwei Kupferplatten mit erhabenem IART-Schriftzug, per LPBF aus Miona-Pulver gedruckt",
        "caption": "Per LPBF gedruckte Kupferteile aus unserem Pulver"
      },
      "faq": {
        "title": "Häufige Fragen",
        "items": [
          {
            "q": "Eignet sich MP-AM für Anlagen mit Infrarotlaser?",
            "a": "Genau dafür wird es entwickelt. Die Fraktion 20–63 µm ist auf LPBF-Anlagen mit Lasern um 1.070 nm ausgelegt. Die Prozessparameter müssen für jede Anlage erarbeitet werden."
          },
          {
            "q": "Ist Kupferpulver aus Reststoffen weniger rein?",
            "a": "Nein. Der gemessene Kupfergehalt von MP-AM liegt bei mindestens 99,95 %, der Sauerstoffgehalt bei 0,02 bis 0,04 %."
          },
          {
            "q": "Wie viel Energie braucht die Herstellung?",
            "a": "Rund 650 kWh pro Tonne, gegenüber bis zu 20.000 kWh pro Tonne bei der Gasverdüsung. Das sind bis zu 97 % weniger."
          },
          {
            "q": "Kann man das Pulver schon bestellen?",
            "a": "Als Serienprodukt noch nicht. Wir sind in der Pilotphase und besprechen Testmengen individuell. Material, Anlage und die wichtigsten Anforderungen helfen uns, eine Anfrage einzuschätzen."
          }
        ]
      },
      "sources": {
        "title": "Quelle",
        "text": "[1] Cabrioli et al., J. Manuf. Mater. Process. 9 (2025) 320, <a href=\"https://doi.org/10.3390/jmmp9090320\" target=\"_blank\" rel=\"noopener\">doi.org/10.3390/jmmp9090320</a>. Alle Angaben zu MP-AM: Miona Powders, vorläufiges Datenblatt MP-AM Cu (H), Version 0.1, Dezember 2026."
      },
      "cta": {
        "title": "Kupfer auf einer Infrarotanlage testen?",
        "button": "Anforderungen besprechen"
      },
      "link": "Kupferpulver für LPBF"
    },
    company: {
      eyebrow: "Unternehmen",
      title: "Achthundertfünfzig Jahre Bergbau, ein neuer Materialkreislauf.",
      lede: "MIONA Powders wurde aus der TU Bergakademie Freiberg ausgegründet — der ältesten Bergakademie der Welt — in der Stadt, die die europäische Metallurgie seit über acht Jahrhunderten prägt.",
      story: "In Freiberg wird seit dem 12. Jahrhundert Metall gewonnen und verarbeitet. MIONA setzt diese Tradition mit einer anderen Ressource fort: nicht Erz aus dem Boden, sondern dünnwandige Kupferreststoffe aus der industriellen Fertigung. Unser Team hat das Verfahren am Institut für Aufbereitungsmaschinen und Recyclingsystemtechnik (IART) der TU Bergakademie Freiberg entwickelt. Dieser mechanische Weg überführt die Reststoffe direkt in Pulver und überspringt den Schmelzschritt, auf den die konventionelle Pulverherstellung angewiesen ist.",
      valuesTitle: "Woran wir uns halten",
      values: [
        { title: "Mechanisch, nicht geschmolzen", desc: "Jeder Prozessschritt vermeidet das erneute Schmelzen des Metalls und senkt den Energiebedarf an der Quelle." },
        { title: "Kreislauf von Grund auf", desc: "Der Einsatzstoff stammt aus Produktionsrückständen statt aus frischem Bergbau — der Kreislauf schließt sich, bevor das Metall zu Abfall wird." },
        { title: "Definierte Klassen statt Einheitspulver", desc: "Sechs definierte Klassen bedeuten: Kunden bestellen nach Korngröße und Morphologie — kein Einheitspulver für alles." }
      ],
      teamTitle: "Führungsteam",
      teamPhotoAlt: "Das Team von MIONA Powders in Freiberg",
      lab: { label: "Unser Labor am IART", credit: "Foto: IART", alt: "Versuchsanlage im Labor des IART" },
      freiberg: { label: "Freiberg, Sachsen", credit: "Foto: TU Bergakademie Freiberg / Universitätsbibliothek", alt: "Blick über Freiberg, Sachsen" },
      roles: {
        mech: "Maschinenbauingenieur",
        cs: "Informatikingenieur",
        env: "Umweltingenieur",
        tb: "Informatik · Finanzen &amp; Wirtschaftlichkeit",
        jg: "Automobilproduktion &amp; Leichtbau · Strategie &amp; Kunden",
        et: "Umwelttechnik · Prozessentwicklung &amp; Validierung",
        pn: "Maschinenbau · Zerkleinerung &amp; Automatisierung"
      },
      milestones: {
        eyebrow: "Meilensteine",
        title: "Vom Forschungsprojekt zum Unternehmen",
        items: [
          { title: "CuprAlUp", desc: "Ein über das ZIM-Programm des Bundeswirtschaftsministeriums gefördertes Forschungsprojekt. Im Fokus standen feine Kupferfraktionen — mit ersten Tests im Laserauftragsschweißen mit mechanisch erzeugtem Pulver." },
          { title: "Patentanmeldungen", desc: "Deutsche Anmeldung DE 10 2023 115 631 im Juni 2023, gefolgt von der europäischen Anmeldung EP 4 480 604 im Juni 2024." },
          { title: "LiCARE", desc: "Ein von der Deutschen Bundesstiftung Umwelt (DBU) gefördertes Projekt, das die Arbeiten auf Beschichtungsanwendungen und weitere Stoffströme ausweitet." },
          { title: "Validierungsförderung &amp; Pilotanlage", desc: "Gefördert von der Sächsischen Aufbaubank und der EU prüfen wir die technische und wirtschaftliche Tragfähigkeit einer Ausgründung. Parallel entsteht auf dem Kreislaufwirtschafts-Campus CircEcon in der Lausitz eine Pilotanlage im semiindustriellen Maßstab." },
          { title: "EXIST-Forschungstransfer", desc: "Gefördert im EXIST-Programm als Forschungstransferprojekt FlexCycle Solutions: Hochskalierung des Verfahrens zur Pilotlinie, standardisierte Pulverchargen, Tests mit Pilotanwendern und Vorbereitung der Ausgründung." },
          { title: "Gründung", desc: "Geplante Gründung als GmbH in Chemnitz, nahe dem Technologie-Campus der TU Chemnitz und 40 km von Freiberg entfernt." }
        ]
      },
      network: {
        title: "Forschungsnetzwerk",
        lede: "Partner für Tests, Qualifizierung und Hochskalierung.",
        partners: [
          "Heimatinstitut mit Laboren für Analytik, Aufschluss und Zerkleinerung",
          "Tests in der additiven Fertigung",
          "Tests in der additiven Fertigung, u. a. LPBF",
          "Gründungsnetzwerk, das das Team seit über drei Jahren begleitet",
          "Kreislaufwirtschafts-Campus in der Lausitz, Standort unserer Pilotanlage"
        ]
      }
    },
    news: {
      pageTitle: "MIONA Powders — Neuigkeiten",
      eyebrow: "Neuigkeiten",
      title: "Was bei MIONA Powders passiert",
      lede: "Presse, Meilensteine und Neuigkeiten aus unserem Team.",
      posts: {
        formnext: {
          date: "21. November 2026",
          category: "Pressemitteilung",
          title: "MIONA Powders gewinnt den formnext Sustainability Award 2026",
          awardAlt: "Das Team von MIONA Powders auf der Bühne der Formnext mit der Trophäe des Sustainability Award und einem Scheck über 4.000 Euro",
          awardCaption: "Preisverleihung auf der Formnext 2026, Frankfurt am Main",
          trophiesAlt: "Die sechs Trophäen der formnext Awards 2026: Design, Sustainability, Rookie, Ambassador, Revolution und Start-up",
          trophiesCaption: "Die formnext Awards 2026 — nominiert waren wir für Rookie und Sustainability",
          trophiesCredit: "Foto: Formnext – Mesago Messe Frankfurt GmbH / Mathias Kutt",
          p1: "Vom 17. bis 20. November 2026 war unser Team die gesamte Woche auf der Formnext in Frankfurt am Main, der Weltleitmesse für die additive Fertigung. Dort waren wir für zwei der formnext Awards nominiert, den Rookie Award und den Sustainability Award. Den Sustainability Award konnten wir gewinnen, verbunden mit einem Preisgeld von 4.000 €. Damals traten wir noch unter unserem Projektnamen FlexCycle Solutions an.",
          p2: "Die Auszeichnung bestätigt unseren Ansatz: Wir stellen Kupferpulver für die additive Fertigung und das Sintern aus dünnwandigen Kupferreststoffen her — rein mechanisch, ohne Schmelzen und ohne Inertgas. Dass dieser Weg auf der wichtigsten Bühne der Branche gewürdigt wird, freut uns sehr und gibt uns Rückenwind für die nächsten Schritte.",
          p3: "Für uns und das zukünftige Start-up ist die Formnext eine der wichtigsten Messen überhaupt. In vier Tagen konnten wir extrem viele gute Gespräche führen und wichtige Informationen sammeln. Wir haben wertvolle Kontakte zu Anlagenherstellern und potenziellen Kunden geknüpft, neue Trends in der additiven Fertigung ergründet und die eine oder andere Idee direkt für unsere Geschäftsentwicklung mitgenommen.",
          p4: "Unterm Strich sind wir mit deutlich mehr Arbeit heimgefahren als hin — und das ist auch gut so. Das Preisgeld und vor allem die vielen neuen Kontakte nehmen wir direkt mit in die nächste Phase: Ab Dezember 2026 bauen wir im Rahmen des EXIST-Forschungstransfers unsere Pilotlinie auf.",
          p5: "Herzlichen Dank an die Veranstalter der formnext Awards, an alle, die in Frankfurt mit uns gesprochen haben, und an alle an der TU Bergakademie Freiberg, die uns auf diesem Weg unterstützen."
        },
        mdr: {
          date: "10. November 2026",
          category: "Presse",
          title: "MDR Sachsenspiegel berichtet über unsere Ausgründung aus der TU Bergakademie Freiberg",
          play: "Beitrag ansehen",
          videoAria: "Beitrag des MDR Sachsenspiegel über MIONA Powders",
          credit: "Video: MDR Sachsenspiegel · Bericht: Monika Di Carlo",
          p1: "Der MDR hat uns für den Sachsenspiegel am Institut für Aufbereitungsmaschinen und Recyclingsystemtechnik (IART) der TU Bergakademie Freiberg besucht. Der Beitrag zeigt, wie wir aus Kupferschrott hochwertiges Kupferpulver für die additive Fertigung und das Sintern herstellen — rein mechanisch, ohne Schmelzen und ohne Inertgas.",
          p2: "Neben Eric Trebeck und Julius Eik Grimmenstein aus unserem Gründungsteam kommt auch Karina Sopp zu Wort, Prorektorin für Nachhaltigkeit und Entrepreneurship der TU Bergakademie Freiberg. Für uns ist der Beitrag ein Meilenstein auf dem Weg von der Forschung zum eigenen Unternehmen: Ab Dezember 2026 bauen wir im Rahmen des EXIST-Forschungstransfers unsere Pilotlinie auf, die Gründung der GmbH ist für 2028 geplant.",
          p3: "Vielen Dank an das Team des MDR und an alle an der TU Bergakademie Freiberg, die uns auf diesem Weg unterstützen."
        }
      }
    },
    career: {
      eyebrow: "Karriere",
      title: "Bauen Sie die mechanische Alternative mit uns.",
      lede: "Wir sind ein kleines, ingenieurgeführtes Team aus Freiberg und bringen ein patentiertes Verfahren vom Labor in die Pilotlinie. Sehen Sie keine passende offene Stelle, wollen aber an geschlossenen Metallkreisläufen mitarbeiten? Dann melden Sie sich gern.",
      openTitle: "Initiativbewerbung",
      openBody: "Erzählen Sie uns von Ihrem Hintergrund und woran Sie arbeiten möchten — wir lesen jede Bewerbung persönlich.",
      form: {
        name: "Name", email: "E-Mail", phone: "Telefon (optional)",
        field: "Interessenbereich",
        fieldOptions: ["Maschinenbau / Prozesstechnik", "Elektrotechnik / Elektronik", "Wirtschaft / Betrieb", "Sonstiges"],
        message: "Nachricht",
        cv: "Lebenslauf (optional)",
        cvHint: "PDF oder Word-Dokument, bis 5 MB.",
        portfolio: "Portfolio-Link (optional)",
        submit: "Bewerbung senden",
        success: "Danke — Ihre Bewerbung wurde versendet. Wir melden uns bei Ihnen.",
        error: "Beim Versand der Bewerbung ist etwas schiefgelaufen — bitte schreiben Sie uns direkt an info@miona-powders.com.",
        errorRequired: "Dieses Feld ist erforderlich.",
        errorEmail: "Bitte eine gültige E-Mail-Adresse angeben."
      }
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Sprechen Sie mit dem Team.",
      lede: "Fragen zu einer Klasse, Probenmaterial für eigene Versuche oder einer Forschungspartnerschaft — erreichen Sie uns direkt.",
      infoTitle: "Kontaktdaten",
      address: "Freiberg, Sachsen, Deutschland",
      generalTitle: "Allgemeine Anfrage",
      quoteTitle: "Angebot anfragen",
      form: {
        name: "Name", company: "Unternehmen (optional)", companyRequired: "Unternehmen",
        email: "E-Mail", message: "Nachricht",
        grade: "Interessante Klassen",
        gradeHint: "Eine oder mehrere auswählen.",
        errorGrade: "Bitte mindestens eine Klasse auswählen.",
        gradeOptions: ["MP-20", "MP-BJ", "MP-AM", "MP-EBM", "MP-Si", "MP-PM", "Noch unklar"],
        quantity: "Geschätzte Menge",
        submitGeneral: "Nachricht senden",
        submitQuote: "Angebot anfragen",
        successGeneral: "Danke — Ihr E-Mail-Programm sollte sich mit der versandbereiten Nachricht geöffnet haben.",
        successQuote: "Danke — Ihr E-Mail-Programm sollte sich mit der versandbereiten Anfrage geöffnet haben.",
        sentGeneral: "Danke — Ihre Nachricht wurde gesendet. Wir melden uns in Kürze.",
        sentQuote: "Danke — Ihre Anfrage wurde gesendet. Wir melden uns in Kürze.",
        error: "Ihre Nachricht konnte nicht gesendet werden. Bitte schreiben Sie uns direkt an info@miona-powders.com.",
        errorRequired: "Dieses Feld ist erforderlich.",
        errorEmail: "Bitte eine gültige E-Mail-Adresse angeben."
      }
    },
    film: { play: "Imagefilm ansehen", aria: "Imagefilm von MIONA Powders" },
    ph: {
      sem: "Mikroskopaufnahme: MP-Partikel (REM)",
      teamWork: "Foto: das Team bei der Arbeit im Labor"
    },
    legal: {
      imprint: {
        pageTitle: "MIONA Powders — Impressum",
        title: "Impressum",
        intro: "MIONA Powders ist ein Gründungsvorhaben in Vorbereitung am Institut für Aufbereitungsmaschinen und Recyclingsystemtechnik (IART) der TU Bergakademie Freiberg im Rahmen des EXIST-Forschungstransferprojekts FlexCycle Solutions. Eine Gesellschaft ist noch nicht gegründet; bis dahin ist die nachstehend genannte Person Anbieter dieser Website.",
        providerTitle: "Angaben gemäß § 5 DDG",
        provider: "Julius Eik Grimmenstein<br>c/o TU Bergakademie Freiberg<br>Institut für Aufbereitungsmaschinen und Recyclingsystemtechnik (IART)<br>Lampadiusstraße 4<br>09599 Freiberg<br>Deutschland",
        contactTitle: "Kontakt",
        contact: "Telefon: +49&nbsp;3731&nbsp;39&nbsp;3768<br>E-Mail: <a href=\"mailto:info@miona-powders.com\">info@miona-powders.com</a>",
        responsibleTitle: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
        responsible: "Julius Eik Grimmenstein, Anschrift wie oben",
        registerTitle: "Handelsregister und Umsatzsteuer",
        register: "Ein Eintrag im Handelsregister und eine Umsatzsteuer-Identifikationsnummer bestehen noch nicht, da bisher keine Gesellschaft gegründet ist.",
        creditsTitle: "Bildnachweise",
        credits: "Blick über Freiberg: TU Bergakademie Freiberg / Universitätsbibliothek. Laborfoto: IART. Sofern nicht anders angegeben, stammen alle weiteren Fotos, Mikroskopaufnahmen und der Imagefilm vom Team von MIONA Powders und vom IART. Video im Beitrag vom 10. November 2026: MDR Sachsenspiegel. Trophäenfoto im Beitrag vom 21. November 2026: Formnext – Mesago Messe Frankfurt GmbH / Mathias Kutt. Die Logos unserer Unterstützer sind Eigentum der jeweiligen Inhaber."
      },
      privacy: {
        pageTitle: "MIONA Powders — Datenschutzerklärung",
        title: "Datenschutzerklärung",
        controllerTitle: "1. Verantwortlicher",
        controller: "Verantwortlicher im Sinne der DSGVO (Gründungsvorhaben MIONA Powders; eine Gesellschaft ist noch nicht gegründet):<br><br>Julius Eik Grimmenstein<br>c/o TU Bergakademie Freiberg<br>Institut für Aufbereitungsmaschinen und Recyclingsystemtechnik (IART)<br>Lampadiusstraße 4<br>09599 Freiberg<br>Deutschland<br>E-Mail: <a href=\"mailto:info@miona-powders.com\">info@miona-powders.com</a><br>Telefon: +49&nbsp;3731&nbsp;39&nbsp;3768",
        overviewTitle: "2. Überblick",
        overview: "Beim Besuch dieser Website werden keine Cookies gesetzt, es sei denn, Sie willigen aktiv in Analyse-Cookies ein (Abschnitt 7). Außer unserem Hosting-Anbieter erhält nur Cloudflare Daten, für anonyme Besucherstatistiken ohne Cookies und für die Weiterleitung unserer weiteren Domains auf diese Website (Abschnitt 8). Schriften, Skripte, Bilder und das Video liefert unser Hosting-Anbieter aus. Wenn Sie ein Formular nutzen oder den Newsletter abonnieren, werden Ihre Angaben in unserem Kundenmanagement-System HubSpot gespeichert (Abschnitte 4 und 6).",
        hostingTitle: "3. Hosting",
        hosting: "Diese Website wird über GitHub Pages bereitgestellt, einen Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf verarbeitet GitHub technisch notwendige Daten, insbesondere Ihre IP-Adresse, Datum und Uhrzeit des Abrufs, die aufgerufene Seite sowie Angaben zu Browser und Betriebssystem, um die Website auszuliefern und ihre Sicherheit zu gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in einer sicheren und zuverlässigen Bereitstellung der Website. Dabei kann eine Übermittlung in die USA erfolgen; GitHub nimmt am EU-US Data Privacy Framework teil. Weitere Informationen: <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener\">GitHub Privacy Statement</a>.",
        formsTitle: "4. Kontakt- und Angebotsformular",
        forms: "Wenn Sie das Kontakt- oder Angebotsformular nutzen, verarbeiten wir die von Ihnen eingegebenen Daten (Name, Unternehmen, E-Mail-Adresse, Ihre Nachricht sowie bei Angebotsanfragen die gewünschte Klasse und die geschätzte Menge) zusammen mit der Seite, von der Sie das Formular gesendet haben, um Ihre Anfrage zu beantworten und unsere Kundenbeziehungen zu pflegen. Das Formular wird an zwei Auftragsverarbeiter übermittelt: an Web3Forms (web3forms.com), das die Einsendung per E-Mail an uns weiterleitet und dessen Server außerhalb der EU liegen können, und an HubSpot (siehe Abschnitt 7), wo Ihre Angaben als Kontakt in unserem CRM gespeichert werden. Haben Sie in Analyse-Cookies eingewilligt, wird die Anfrage mit Ihren früheren Besuchen dieser Website verknüpft. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf einen möglichen Vertrag gerichtet ist (z. B. eine Angebotsanfrage), im Übrigen Art. 6 Abs. 1 lit. f DSGVO auf Grundlage unseres Interesses an der Beantwortung von Anfragen und der Pflege von Geschäftskontakten. Wir löschen Ihre Angaben, wenn sie für diesen Zweck nicht mehr erforderlich sind oder Sie widersprechen, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.",
        emailTitle: "5. Kontakt per E-Mail oder Telefon",
        email: "Wenn Sie uns per E-Mail oder Telefon kontaktieren, verarbeiten wir Ihre Angaben zur Bearbeitung Ihrer Anfrage auf denselben Rechtsgrundlagen wie oben und erfassen sie gegebenenfalls als Kontakt in HubSpot.",
        newsletterTitle: "6. Newsletter",
        newsletter: "Wenn Sie unseren Newsletter abonnieren, verarbeiten wir Ihre E-Mail-Adresse, um ihn Ihnen zuzusenden. Die Anmeldung erfolgt im Double-Opt-in-Verfahren: Sie erhalten eine E-Mail mit einem Bestätigungslink und werden erst aufgenommen, wenn Sie diesen anklicken. Wir speichern den Zeitpunkt von Anmeldung und Bestätigung sowie den Einwilligungstext, dem Sie zugestimmt haben, um Ihre Einwilligung nachweisen zu können. Der Versand erfolgt über HubSpot (siehe Abschnitt 7). HubSpot erfasst dabei auch, ob Newsletter geöffnet und welche Links angeklickt werden, damit wir sehen, welche Themen unsere Leser interessieren. Rechtsgrundlage ist Ihre Einwilligung, Art. 6 Abs. 1 lit. a DSGVO. Sie können sie jederzeit über den Abmeldelink in jedem Newsletter oder per E-Mail an uns widerrufen; wir löschen Ihre Adresse dann aus dem Verteiler.",
        analyticsTitle: "7. Analyse mit HubSpot (nur mit Ihrer Einwilligung)",
        analytics: "Wir nutzen HubSpot, einen Dienst der HubSpot Ireland Limited, One Dockland Central, Guild Street, Dublin 1, Irland (Muttergesellschaft: HubSpot, Inc., USA), als CRM, für unseren Newsletter und, wenn Sie einwilligen, zur Analyse der Website. Unser HubSpot-Konto wird im EU-Rechenzentrum von HubSpot betrieben; mit HubSpot haben wir einen Vertrag zur Auftragsverarbeitung geschlossen. Eine Übermittlung in die USA ist nicht ausgeschlossen; die HubSpot, Inc. nimmt am EU-US Data Privacy Framework teil.<br><br>Erst wenn Sie im Cookie-Banner auf „Akzeptieren“ klicken, lädt diese Website den Tracking-Code von HubSpot. Er setzt dann die Cookies <code>__hstc</code> (Wiedererkennung, 6 Monate), <code>hubspotutk</code> (Verknüpfung von Besuchen mit Formulareinsendungen, 6 Monate), <code>__hssc</code> (Sitzung, 30 Minuten) und <code>__hssrc</code> (Erkennung einer neuen Sitzung, bis zum Schließen des Browsers) und verarbeitet Ihre IP-Adresse (auch, um das Unternehmensnetz zu erkennen, aus dem Sie uns besuchen), die aufgerufenen Seiten, den Zeitpunkt des Besuchs, die verweisende Website oder Kampagne sowie Angaben zu Gerät und Browser. Damit verstehen wir, wie Besucher unsere Website finden und nutzen, und sehen bei einer Anfrage, welche Seiten Sie vorher angesehen haben. Rechtsgrundlage ist Ihre Einwilligung, § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 lit. a DSGVO. Sie können sie jederzeit mit Wirkung für die Zukunft unter „Cookie-Einstellungen“ im Footer jeder Seite widerrufen; die HubSpot-Cookies werden dann gelöscht. Weitere Informationen: <a href=\"https://legal.hubspot.com/de/privacy-policy\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung von HubSpot</a>.",
        statsTitle: "8. Cloudflare: Besucherstatistik ohne Cookies und Weiterleitung von Domains",
        stats: "Um zu wissen, wie viele Menschen unsere Website besuchen und welche Seiten sie lesen, nutzen wir Cloudflare Web Analytics, einen Dienst der Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA. Jede Seite lädt dazu ein kleines Skript von Cloudflare, das beim Seitenaufruf die Adresse der Seite, die verweisende Website, den Zeitpunkt des Besuchs, Ladezeiten sowie Browser, Betriebssystem und Gerätetyp übermittelt. Cloudflare setzt keine Cookies, speichert nichts auf Ihrem Gerät und bildet keine Nutzerprofile; Besuche werden nur zusammengefasst gezählt und lassen sich keinen einzelnen Besuchern zuordnen. Ihre IP-Adresse wird beim Laden des Skripts technisch bedingt an Cloudflare übermittelt, aber nicht für die Auswertung verwendet und dafür nicht gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt darin, die Reichweite unserer Website zu messen und ihre Inhalte zu verbessern. Dabei können Daten in die USA übermittelt werden; die Cloudflare, Inc. nimmt am EU-US Data Privacy Framework teil, und wir haben mit Cloudflare einen Auftragsverarbeitungsvertrag geschlossen. Sie können jederzeit widersprechen (Abschnitt 10); wenn Sie Skripte von static.cloudflareinsights.com in Ihrem Browser blockieren, unterbleibt die Messung ebenfalls. Weitere Informationen: <a href=\"https://www.cloudflare.com/privacypolicy/\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung von Cloudflare</a>.<br><br>Außerdem leiten wir über Cloudflare unsere weiteren Domains, zum Beispiel miona-powders.de und flexcyclesolutions.com, auf www.miona-powders.com weiter. Rufen Sie eine dieser Adressen auf, verarbeitet Cloudflare technisch notwendige Daten, insbesondere Ihre IP-Adresse, Datum und Uhrzeit des Abrufs, die aufgerufene Adresse sowie Angaben zu Browser und Betriebssystem, um Sie weiterzuleiten und den Dienst vor Angriffen zu schützen. Wenn Sie www.miona-powders.com direkt aufrufen, findet keine Weiterleitung über Cloudflare statt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt darin, dass unsere weiteren und früheren Adressen sicher und zuverlässig erreichbar bleiben. Die obigen Angaben zur Übermittlung in die USA und zum Auftragsverarbeitungsvertrag gelten auch hier.",
        storageTitle: "9. Speicherung in Ihrem Browser",
        storage: "Ihre Sprachauswahl (Deutsch oder Englisch) und Ihre Wahl im Cookie-Banner werden im lokalen Speicher Ihres Browsers (localStorage) abgelegt, damit die Website sie beim nächsten Besuch beibehält. Diese Informationen verlassen Ihr Gerät nicht. Die Speicherung ist für die von Ihnen gewünschte Funktion erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Sie können sie jederzeit in den Einstellungen Ihres Browsers löschen.",
        rightsTitle: "10. Ihre Rechte",
        rights: "Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Einer Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO können Sie jederzeit widersprechen (Art. 21), und erteilte Einwilligungen können Sie jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3). Wenden Sie sich dafür an <a href=\"mailto:info@miona-powders.com\">info@miona-powders.com</a>. Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, zum Beispiel bei der Sächsischen Datenschutz- und Transparenzbeauftragten.",
        updated: "Stand: Dezember 2026"
      }
    }
  }
};

(function () {
  function resolve(obj, path) {
    return path.split('.').reduce(function (o, k) {
      return (o && o[k] !== undefined) ? o[k] : null;
    }, obj);
  }

  // Articles live one folder deeper (data-root="../"); adjust the page links
  // inside translated texts.
  var root = document.documentElement.getAttribute('data-root');
  if (root) {
    ['en', 'de'].forEach(function (l) {
      var t = window.FLX_I18N[l];
      t.consent.text = t.consent.text.replace('href="privacy', 'href="' + root + 'privacy');
      t.footer.newsletter.consent = t.footer.newsletter.consent.replace('href="privacy', 'href="' + root + 'privacy');
    });
  }

  function applyLang(lang) {
    var dict = window.FLX_I18N[lang];
    if (!dict) return;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = resolve(dict, el.getAttribute('data-i18n'));
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var val = resolve(dict, el.getAttribute('data-i18n-html'));
      if (val !== null) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = resolve(dict, el.getAttribute('data-i18n-placeholder'));
      if (val !== null) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      var val = resolve(dict, el.getAttribute('data-i18n-aria-label'));
      if (val !== null) el.setAttribute('aria-label', val);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = resolve(dict, el.getAttribute('data-i18n-alt'));
      if (val !== null) el.setAttribute('alt', val);
    });

    document.dispatchEvent(new CustomEvent('flx:langchange', { detail: { lang: lang } }));
  }

  // The language is fixed by the URL (/ is English, /de/ is German). The switch
  // is two links; only a click on it stores a choice, which the redirect script
  // in the <head> of the English pages reads.
  function initLang() {
    applyLang(document.documentElement.lang === 'de' ? 'de' : 'en');
    document.querySelectorAll('.lang-switch a').forEach(function (link) {
      link.addEventListener('click', function () {
        try { localStorage.setItem('flx-lang', link.dataset.lang); } catch (e) { /* storage blocked */ }
      });
    });
  }

  window.FLX_applyLang = applyLang;
  document.addEventListener('DOMContentLoaded', initLang);
})();
