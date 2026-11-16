import { soundEngine } from "./haptics";

export async function createResume() {
    soundEngine.relayClick();
    const {jsPDF} = await import("jspdf");
    const doc = new jsPDF({unit: "mm", format: "a4"});

    const K = [0, 0, 0] as const; // black
    const GR = [90, 90, 90] as const; // gray
    const LG = [160, 160, 160] as const; // light gray
    const WH = [255, 255, 255] as const; // white

    const PW = 210, PH = 297;
    const SB = 68;
    const ML = SB + 8;
    const MR = 14;
    const MW = PW - ML - MR;
    const SML = 8;
    const SMW = SB - SML - 4;

    // white header with bottom border
    doc.setFillColor(...WH);
    doc.rect(0, 0, PW, 46, "F");
    doc.setDrawColor(...LG);
    doc.setLineWidth(0.4);
    doc.line(0, 46, PW, 46);

    doc.setTextColor(...K);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.text("RAMESH MAHARJAN", PW / 2, 18, {align: "center"});

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(...GR);
    doc.text("Full-Stack Developer", PW / 2, 26, {align: "center"});

    doc.setFontSize(9.5);
    doc.setTextColor(...GR);
    doc.text("React  Next.js  Node.js  Java  Grails  Django  PostgreSQL", PW / 2, 33, {align: "center"});

    doc.setFontSize(8.5);
    doc.setTextColor(...LG);
    const headerContactText = "mhrjan0@gmail.com   |   Kathmandu, Nepal   |   github.com/Rames0   |   linkedin.com/in/ramesh-mhr";
    doc.text(headerContactText, PW / 2, 40, {align: "center"});
    const hctw = doc.getTextWidth(headerContactText);
    doc.link((PW - hctw) / 2, 40 - 3.5, hctw, 4.5, {url: "mailto:mhrjan0@gmail.com"});

    // sidebar divider (starts after header)
    doc.setFillColor(...LG);
    doc.rect(SB - 0.5, 46, 0.5, PH - 46, "F");

    let sy = 52;
    let my = 52;

    const sectionHeading = (label: string, x: number, y: number, w: number) => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        doc.setTextColor(...K);
        doc.text(label.toUpperCase(), x, y);
        doc.setDrawColor(...K);
        doc.setLineWidth(0.4);
        doc.line(x, y + 1.2, x + w, y + 1.2);
        return y + 5;
    };

    const justifyLine = (line: string, x: number, y: number, w: number) => {
        const words = line.trim().split(" ");
        if (words.length <= 1) {
            doc.text(line, x, y);
            return;
        }
        const totalWordWidth = words.reduce((sum: number, wd: string) => sum + doc.getTextWidth(wd), 0);
        const gap = (w - totalWordWidth) / (words.length - 1);
        let cx = x;
        words.forEach((word: string, wi: number) => {
            doc.text(word, cx, y);
            cx += doc.getTextWidth(word) + (wi < words.length - 1 ? gap : 0);
        });
    };

    const bodyText = (text: string, x: number, y: number, w: number) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9.5);
        doc.setTextColor(...K);
        const lines: string[] = doc.splitTextToSize(text, w);
        lines.forEach((line: string, idx: number) => {
            if (idx === lines.length - 1) doc.text(line, x, y + idx * 4.6);
            else justifyLine(line, x, y + idx * 4.6, w);
        });
        return y + lines.length * 4.6;
    };

    const bullet = (text: string, x: number, y: number, w: number) => {
        doc.setFontSize(9.5);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(...K);
        doc.text("-", x + 0.5, y);
        const bw = w - 4;
        const lines: string[] = doc.splitTextToSize(text, bw);
        lines.forEach((line: string, idx: number) => {
            if (idx === lines.length - 1) doc.text(line, x + 3.5, y + idx * 4.6);
            else justifyLine(line, x + 3.5, y + idx * 4.6, bw);
        });
        return y + lines.length * 4.6;
    };

    const checkMain = (need: number) => {
        if (my + need > PH - 10) {
            doc.addPage();
            doc.setFillColor(...LG);
            doc.rect(SB - 0.5, 0, 0.5, PH, "F");
            my = 14;
        }
    };

    // ── SIDEBAR ────────────────────────────────────────────────────────────
    sy = sectionHeading("Contact", SML, sy, SMW);
    ([
        {label: "Email", val: "mhrjan0@gmail.com", url: "mailto:mhrjan0@gmail.com"},
        {label: "Location", val: "Kathmandu, Nepal", url: ""},
        {label: "GitHub", val: "github.com/Rames0", url: "https://github.com/Rames0"},
        {
            label: "LinkedIn",
            val: "linkedin.com/in/ramesh-mhr",
            url: "https://www.linkedin.com/in/ramesh-mhr-1b0514337/"
        },
    ]).forEach(({label, val, url}) => {
        doc.setFontSize(8.5);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(...GR);
        doc.text(label, SML, sy);
        doc.setFont("helvetica", "normal");
        const lines = doc.splitTextToSize(val, SMW);
        const textY = sy + 3.8;
        if (url) {
            doc.setTextColor(0, 0, 200);
            doc.text(lines, SML, textY);
            const tw = doc.getTextWidth(lines[0]);
            doc.link(SML, textY - 3.5, tw, 4.5, {url});
        } else {
            doc.setTextColor(...K);
            doc.text(lines, SML, textY);
        }
        sy += lines.length * 3.8 + 4.5;
    });
    sy += 3;

    sy = sectionHeading("Technical Skills", SML, sy, SMW);
    ([
        {cat: "Frontend", items: "Next.js, React, TypeScript, Tailwind CSS, JavaScript, Html, Css"},
        {cat: "Backend", items: "Node.js, PHP, Laravel, Java, Grails, Django, REST APIs"},
        {cat: "Database", items: "PostgreSQL, MariaDB, MySQL"},
        {cat: "Tools", items: "Git, CI/CD, Linux"},
    ]).forEach((g) => {
        doc.setFontSize(8.5);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(...GR);
        doc.text(g.cat, SML, sy);
        sy += 4;
        doc.setFont("helvetica", "normal");
        doc.setTextColor(...K);
        const lines = doc.splitTextToSize(g.items, SMW);
        doc.text(lines, SML, sy);
        sy += lines.length * 4.2 + 2;
    });
    sy += 3;

    sy = sectionHeading("Education", SML, sy, SMW);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...K);
    doc.text("Bachelor of Computer", SML, sy);
    sy += 4.2;
    doc.text("Applications (BCA)", SML, sy);
    sy += 4.2;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...GR);
    doc.text("TU University", SML, sy);
    sy += 9;

    sy = sectionHeading("Programming Languages", SML, sy, SMW);
    (["JavaScript", "TypeScript", "Python", "Java", "PHP"] as string[])
        .forEach((lang: string) => {
            doc.setFontSize(8.5);
            doc.setFont("helvetica", "normal");
            doc.setTextColor(...K);
            doc.text(lang, SML, sy);
            sy += 5.5;
        });

    // ── MAIN CONTENT ───────────────────────────────────────────────────────
    my = sectionHeading("Professional Summary", ML, my, MW);
    const summaryText =
        "Full-Stack Developer with 1+ year of hands-on experience building resilient web applications. " +
        "Delivered 6+ production projects spanning government portals, restaurant POS systems, and multi-language " +
        "consultancy platforms. Proficient across the full stack from React and Next.js UIs to Java/Grails and " +
        "Node.js backends with optimised relational databases.";
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(...K);
    const summaryLines: string[] = doc.splitTextToSize(summaryText, MW);
    summaryLines.forEach((line: string, idx: number) => {
        const isLast = idx === summaryLines.length - 1;
        if (isLast) {
            doc.text(line, ML, my);
        } else {
            const words = line.trim().split(" ");
            if (words.length > 1) {
                const totalWordWidth = words.reduce((sum: number, w: string) => sum + doc.getTextWidth(w), 0);
                const gap = (MW - totalWordWidth) / (words.length - 1);
                let cx = ML;
                words.forEach((word: string, wi: number) => {
                    doc.text(word, cx, my);
                    cx += doc.getTextWidth(word) + (wi < words.length - 1 ? gap : 0);
                });
            } else {
                doc.text(line, ML, my);
            }
        }
        my += 4.6;
    });
    my += 5;

    checkMain(50);
    my = sectionHeading("Professional Experience", ML, my, MW);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...K);
    doc.text("Full-Stack Developer", ML, my);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(...GR);
    doc.text("2024 - Present", PW - MR, my, {align: "right"});
    my += 5;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...GR);
    doc.text("NIRC Nepal - Nepal Incubation & Research Center", ML, my);
    my += 6;

    ([
        "Architected and shipped 6+ production applications across diverse industry verticals.",
        "Engineered a real-time restaurant POS ensuring immediate order dispatch routing.",
        "Built a multi-language consultancy platform (8 locales) expanding reach to 10+ countries.",
        "Optimised query paths and frontend bundle sizes, improving client-side render speeds.",
        "Introduced CI/CD pipelines automating testing and deployment workflows.",
        "Developed a government portal digitising 50+ citizen-facing services using Java and Grails.",
    ] as string[]).forEach((a) => {
        checkMain(8);
        my = bullet(a, ML, my, MW) + 1;
    });
    my += 5;

    checkMain(30);
    my = sectionHeading("Key Projects", ML, my, MW);

    ([
        {
            title: "Ambience Infosys - Corporate Website",
            stack: "Next.js  Node.js  Tailwind CSS  MariaDB",
            desc: "Full-featured IT company site with service showcase, testimonials, and CMS. Drove modern brand presence and optimized SEO CMS.",
        },
        {
            title: "Kansai Japanese Language Institute - LMS",
            stack: "Next.js  Node.js  MariaDB",
            desc: "Course management and student-enrollment platform serving 500+ learners with progress analytics.",
        },
        {
            title: "Rakmina Consultancy - Multi-language Platform",
            stack: "Next.js  MariaDB  i18n (8 locales)",
            desc: "Internationalised consultancy portal expanding reach across 10+ countries.",
        },
        {
            title: "Lucazsoft - Restaurant POS System",
            stack: "Next.js  Node.js  MariaDB  WebSockets",
            desc: "End-to-end POS with inventory tracking, live order updates, and financial reporting.",
        },
        {
            title: "GWP - Government Web Portal",
            stack: "Java  Grails  JavaScript  HTML  CSS",
            desc: "Secure, accessible portal consolidating 50+ government services for citizens.",
        },
        {
            title: "Xoditor - Document Editor",
            stack: "Vanilla JavaScript  CodeMirror  HTML  CSS",
            desc: "Built a self-hosted JavaScript document editor for real writing: typography, tables, Nepali fonts, and a CodeMirror HTML source view. One stylesheet and script, HTML in and HTML out, with no API key or hosted account.",
        },
    ]).forEach((p) => {
        checkMain(22);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.setTextColor(...K);
        doc.text(p.title, ML, my);
        my += 4.2;

        doc.setFont("helvetica", "italic");
        doc.setFontSize(9);
        doc.setTextColor(...GR);
        doc.text(p.stack, ML, my);
        my += 4.5;

        my = bodyText(p.desc, ML, my, MW) + 4;
    });

    const date = new Date().toISOString().split("T")[0];
    doc.save(`Ramesh_Maharjan_CV_${date}.pdf`);
}
