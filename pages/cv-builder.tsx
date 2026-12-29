import { useState } from 'react';
import { PROFILE_SECTIONS, ProfileSection, CustomString } from '../data/about';
import IDTreeRenderer from '../components/IDTreeRenderer';
import { saveAs } from 'file-saver';

function getText(str: string | CustomString, useCompact: boolean) {
  if (typeof str === "string") return str;
  if (useCompact && str.short) return str.short;
  return str.default;
}

function filterSections(sections: ProfileSection[], visibleIds: Record<string, boolean>) {
  // Recursively filter sections/items/blocks/images by visibleIds
  return sections
    .filter(section => visibleIds[section.id] !== false)
    .map(section => ({
      ...section,
      items: section.items
        .filter(item => visibleIds[item.id] !== false)
        .map(item => ({
          ...item,
          description: item.description
            ?.filter(block => visibleIds[block.id] !== false)
            .map(block => {
              if (block.type === "list" && Array.isArray(block.content)) {
                return {
                  ...block,
                  content: block.content.filter(
                    (c: any) => !c.id || visibleIds[c.id] !== false
                  ),
                };
              }
              return block;
            }),
          images: item.images?.filter(img => visibleIds[img.id] !== false),
        })),
    }));
}

function latexEscape(str: string) {
  // Escape LaTeX special characters
  return str
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/([%$&#_^{}])/g, '\\$1')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');
}

function generateListLatex(block: any, useCompact: boolean): string {
  if (block.type !== "list" || !Array.isArray(block.content)) return '';

  if (block.isHorizontal) {
    // Handle horizontal lists - join with separators with minimum spacing
    const items = block.content.map(entry => `\\mbox{${latexEscape(getText(entry, useCompact))}}`);
    return `${items.join('\\hspace{1em plus 1fill}')}\n\n`;
  } else {
    // Handle vertical lists - use itemize
    let latex = "\\begin{itemize}[leftmargin=*,noitemsep,topsep=0pt]\n";
    let inNestedList = false;
    
    for (const entry of block.content) {
      const text = latexEscape(getText(entry, useCompact));
      
      if (entry.isIndented) {
        if (!inNestedList) {
          latex += "  \\begin{itemize}[leftmargin=*,noitemsep,topsep=0pt,label=$\\circ$]\n";
          inNestedList = true;
        }
        latex += `    \\item ${text}\n`;
      } else {
        if (inNestedList) {
          latex += "  \\end{itemize}\n";
          inNestedList = false;
        }
        latex += `  \\item ${text}\n`;
      }
    }
    
    if (inNestedList) {
      latex += "  \\end{itemize}\n";
    }
    
    latex += "\\end{itemize}\n\n";
    return latex;
  }
}

function generateLatex(sections: ProfileSection[], useCompact: boolean) {
  let latex = `\\documentclass[a4paper,11pt]{article}
\\usepackage[top=1.27cm,bottom=1.27cm,left=2cm,right=2cm]{geometry}
\\usepackage{enumitem}
\\usepackage[colorlinks=true,linkcolor=blue,urlcolor=blue,citecolor=blue]{hyperref}
\\usepackage{fontspec}
\\setmainfont{Calibri}
\\setlength{\\parindent}{0pt}
\\begin{document}
`;

  // Handle title section first - find the first section with a title
  const titleSection = sections.find(section => section.title);
  if (titleSection?.title) {
    const title = titleSection.title;
    latex += `\\begin{center}\n`;
    latex += `\\textbf{\\Large ${latexEscape(title.name)}}\\\\\n`;

    // Combine location and links on the same line
    let locationAndLinks = '';
    if (title.where) {
      locationAndLinks += latexEscape(title.where);
    }
    if (title.links && title.links.length > 0) {
      const linkStrings = title.links.map(link =>
        `\\href{${latexEscape(link.url)}}{${latexEscape(getText(link.label, useCompact))}}`
      );
      if (locationAndLinks) {
        locationAndLinks += ' | ' + linkStrings.join(' | ');
      } else {
        locationAndLinks = linkStrings.join(' | ');
      }
    }
    if (locationAndLinks) {
      latex += `${locationAndLinks}\\\\\n`;
    }

    latex += `\\end{center}\n\n`;

    // Add description
    if (title.description) {
      for (const block of title.description) {
        if (block.type === "paragraph") {
          latex += `${latexEscape(getText(block.content as string, useCompact))}\n\n`;
        } else if (block.type === "list" && Array.isArray(block.content)) {
          latex += generateListLatex(block, useCompact);
        }
      }
    }
  }

  // Handle other sections (excluding the one with the title)
  for (const section of sections.filter(s => !s.title)) {
    latex += `\\vspace{1em}\\textbf{\\underline{${latexEscape(getText(section.header, useCompact))}}}\n\n`;
    for (const item of section.items) {
      // Start minipage to keep item together on same page
      latex += "\\begin{minipage}{\\textwidth}\n\n";
      
      if (item.header) {
        latex += `\\vspace{0.8em}\\textbf{${latexEscape(getText(item.header, useCompact))}`;
        if (item.establishment) {
          latex += ` - ${latexEscape(getText(item.establishment, useCompact))}`;
        }
        latex += `}`;
        
        // Add dates on the right side of the same line as header
        if (item.dates) {
          latex += ` \\hfill {\\small ${latexEscape(getText(item.dates, useCompact))}}`;
        }
        latex += `\n\n`;
      }
      // Add where on the left on its own line
      if (item.where) {
        latex += `{\\small ${latexEscape(getText(item.where, useCompact))}}\n\n`;
      }
      if (item.description) {
        for (let i = 0; i < item.description.length; i++) {
          const block = item.description[i];
          // Add spacing before first description block if item has no header
          if (!item.header && i === 0) {
            latex += "\\vspace{0.5em}";
          }
          
          if (block.type === "paragraph") {
            latex += `${latexEscape(getText(block.content as string, useCompact))}\n\n`;
          } else if (block.type === "list" && Array.isArray(block.content)) {
            latex += generateListLatex(block, useCompact);
          }
        }
      }
      if (item.links && item.links.length > 0) {
        latex += "\\begin{itemize}[leftmargin=*,noitemsep,topsep=0pt]\n";
        for (const link of item.links) {
          latex += `  \\item \\href{${latexEscape(link.url)}}{${latexEscape(getText(link.label, useCompact))}}\n`;
        }
        latex += "\\end{itemize}\n\n";
      }
      
      // End minipage
      latex += "\\end{minipage}\n\n";
    }
  }
  latex += "\\end{document}\n";
  return latex;
}

const MAX_LATEXONLINE_LENGTH = 4000; // safe limit for GET requests

export default function CVBuilder() {
  const [useCompact, setUseCompact] = useState(false);
  const [visibleIds, setVisibleIds] = useState<Record<string, boolean>>({});
  const [latex, setLatex] = useState<string>("");
  const [showLatex, setShowLatex] = useState(false);

  const handleToggle = (id: string) => {
    setVisibleIds((prev) => ({ ...prev, [id]: prev[id] === false }));
  };

  const generateCV = () => {
    const filtered = filterSections(PROFILE_SECTIONS, visibleIds);
    const latexDoc = generateLatex(filtered, useCompact);
    setLatex(latexDoc);
    setShowLatex(true);
  };

  const downloadTex = () => {
    const blob = new Blob([latex], { type: "text/x-tex;charset=utf-8" });
    saveAs(blob, "cv.tex");
  };

  const downloadPDF = () => {
    if (latex.length > MAX_LATEXONLINE_LENGTH) {
      alert("Your CV is too large to compile online. Please download the .tex file and compile it locally.");
      return;
    }
    const url = `https://latexonline.cc/compile?text=${encodeURIComponent(latex)}&download=CV.pdf`;
    window.open(url, "_blank");
  };

  return (
    <main className="p-8">
      <div className="mb-6">
        <label className="flex items-center mb-6 gap-2">
          <input
            type="checkbox"
            checked={useCompact}
            onChange={() => setUseCompact((v) => !v)}
          />
          <span>Compact</span>
        </label>
        <IDTreeRenderer visibleIds={visibleIds} onToggle={handleToggle} />
      </div>

      <button onClick={generateCV} className="mt-4 bg-blue-600 text-white p-2 rounded">
        Generate CV
      </button>

      {latex && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-2">Generated LaTeX</h2>
          <div className="flex gap-4 mb-4">
            <button
              onClick={downloadTex}
              className="bg-gray-700 text-white px-3 py-1 rounded"
            >
              Download .tex
            </button>
            <button
              onClick={downloadPDF}
              className="bg-green-700 text-white px-3 py-1 rounded"
            >
              Download PDF
            </button>
          </div>
        </div>
      )}
    </main>
  );
}