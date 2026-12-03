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
    doc.rect(0, 0, PW, 43, "F");
    doc.setDrawColor(...LG);
    doc.setLineWidth(0.4);
    doc.line(0, 43, PW, 43);

    doc.setTextColor(...K);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.text("RAMESH MAHARJAN", PW / 2, 15, {align: "center"});

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(...GR);
    doc.text("Full-Stack Developer", PW / 2, 23, {align: "center"});

    doc.setFontSize(9.5);
    doc.setTextColor(...GR);
    doc.text("Grails  MySQL  React  Next.js  Node.js  Java", PW / 2, 30, {align: "center"});

    doc.setFontSize(8.5);
    doc.setTextColor(...LG);
    const headerContactText = "mhrjan0@gmail.com   |   Kathmandu, Nepal   |   github.com/Rames0";
    doc.text(headerContactText, PW / 2, 37, {align: "center"});
    const hctw = doc.getTextWidth(headerContactText);
    doc.link((PW - hctw) / 2, 37 - 3.5, hctw, 4.5, {url: "mailto:mhrjan0@gmail.com"});

    // sidebar divider (starts after header)
    doc.setFillColor(...LG);
    doc.rect(SB - 0.5, 43, 0.5, PH - 43, "F");

    let sy = 49;
    let my = 49;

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
        if (my + need > PH - 5) {
            doc.addPage();
            doc.setFillColor(...LG);
            doc.rect(SB - 0.5, 0, 0.5, PH, "F");
            my = 8;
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
            val: "linkedin.com/in/ramesh-mhr-1b0514337",
            url: "https://www.linkedin.com/in/ramesh-mhr-1b0514337"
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
        {cat: "Proficient", items: "Grails, Node.js, React, Next.js, TypeScript, JavaScript, Tailwind CSS"},
        {cat: "Familiar", items: "WebSockets, MariaDB, MySQL, PostgreSQL, Java, Three.js, CodeMirror, PHP, Python, Laravel, cPanel, web servers"},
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
    doc.text("Tribhuvan University, 2025", SML, sy);
    sy += 9;

    sy = sectionHeading("Programming Languages", SML, sy, SMW);
    ["JavaScript", "TypeScript", "Java", "PHP", "Python"]
        .forEach((lang: string) => {
            doc.setFontSize(8.5);
            doc.setFont("helvetica", "normal");
            doc.setTextColor(...K);
            doc.text(lang, SML, sy);
            sy += 5.5;
        });

    // ── MAIN CONTENT ───────────────────────────────────────────────────────
    my = sectionHeading("Professional Summary", ML, my, MW);
    const summaryText = "Full-Stack Developer at NIRC Nepal since 2024. At NIRC Nepal I worked on GWP and Rakmina. My personal projects include restaurant ordering and a browser-based editor.";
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
        "Developed Rakmina, a multilingual recruitment platform for job seekers and employers.",
        "Developed GWP with Grails and MySQL for government employees serving citizens.",
    ] as string[]).forEach((a) => {
        checkMain(8);
        my = bullet(a, ML, my, MW) + 1;
    });
    my += 5;

    checkMain(30);
    my = sectionHeading("Selected Projects", ML, my, MW);

    ([
        {
            title: "Ambience Infosys - Corporate Website",
            stack: "Personal project | Next.js  Node.js  Tailwind CSS  MariaDB",
            desc: "Full-featured IT company site with service showcase, testimonials, and CMS.",
        },
        {
            title: "Kansai Japanese Language Institute - LMS",
            stack: "Personal project | Next.js  Node.js  MariaDB",
            desc: "Course management and student-enrollment platform for prospective students.",
        },
        {
            title: "Rakmina - Recruitment Platform",
            stack: "NIRC Nepal | Multilingual navigation and job listings",
            desc: "Job seekers can browse openings and employers can register to find staff.",
        },
        {
            title: "Restaurant Management System",
            stack: "Personal project | Next.js  Node.js  MariaDB  WebSockets",
            desc: "End-to-end POS with inventory tracking, live order updates, and financial reporting.",
        },
        {
            title: "GWP - Government Public Services Portal",
            stack: "NIRC Nepal | Grails  MySQL  Java  JavaScript  HTML  CSS",
            desc: "Developed the frontend and backend of a Grails and MySQL portal that government employees use to deliver public services to citizens.",
        },
        {
            title: "Xoditor - Frontend Document Editor",
            stack: "Personal project | Vanilla JavaScript  CodeMirror  HTML  CSS",
            desc: "Built a JavaScript editor that runs entirely in the browser, with rich-text editing, tables, and a CodeMirror HTML source view.",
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
