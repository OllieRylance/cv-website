import { useState } from 'react';
import { PROFILE_SECTIONS, ProfileSection, CustomString, Title } from '../data/about';
import IDTreeRenderer from '../components/IDTreeRenderer';

function getText(str: string | CustomString, useCompact: boolean) {
  if (typeof str === "string") return str;
  if (useCompact && str.short) return str.short;
  return str.default;
}

function TitleRenderer({
  title,
  useCompact,
  visibleIds,
}: {
  title: Title;
  useCompact: boolean;
  visibleIds: Record<string, boolean>;
}) {
  const isVisible = (id: string) => visibleIds[id] !== false;

  if (!isVisible(title.id)) return null;

  return (
    <div className="mb-8 text-center">
      <h1 className="text-3xl font-bold mb-4">{title.name}</h1>
      {title.where && (
        <p className="text-gray-600 mb-4">{title.where}</p>
      )}
      {title.links && title.links.length > 0 && (
        <div className="mb-4 flex justify-center flex-wrap gap-4">
          {title.links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {getText(link.label, useCompact)}
            </a>
          ))}
        </div>
      )}
      {title.description && title.description.length > 0 && (
        <div className="max-w-4xl mx-auto">
          {title.description
            .filter(block => isVisible(block.id))
            .map((block, i) => {
              if (block.type === "paragraph") {
                return (
                  <p key={i} className="text-gray-700 mb-2 text-left">
                    {getText(block.content as string, useCompact)}
                  </p>
                );
              }
              if (block.type === "list" && Array.isArray(block.content)) {
                const isHorizontal = !!block.isHorizontal;
                return (
                  <ul
                    key={i}
                    className={
                      isHorizontal
                        ? "flex flex-wrap gap-x-16 text-gray-800 mb-2 ml-2 list-disc list-inside"
                        : "list-disc text-gray-800 mb-2 ml-2 list-inside text-left"
                    }
                  >
                    {(block.content as CustomString[])
                      .filter(desc => isVisible(desc.id))
                      .map((desc, j) => (
                        <li
                          key={j}
                          className={
                            "list-item" +
                            (!isHorizontal && desc.isIndented ? " ml-8" : "")
                          }
                        >
                          {getText(desc, useCompact)}
                        </li>
                      ))}
                  </ul>
                );
              }
              return null;
            })}
        </div>
      )}
    </div>
  );
}

function SectionRenderer({
  section,
  useCompact,
  visibleIds,
}: {
  section: ProfileSection;
  useCompact: boolean;
  visibleIds: Record<string, boolean>;
}) {
  const isVisible = (id: string) => visibleIds[id] !== false;

  // Don't render sections that only have a title (like profile-summary)
  if (section.title && section.items.length === 0) {
    return null;
  }

  return isVisible(section.id) ? (
    <section className="mb-8">
      <h2 className="text-xl font-semibold mb-4">{getText(section.header, useCompact)}</h2>
      <ul className="space-y-4">
        {section.items
          .filter(item => isVisible(item.id))
          .map((item, idx) => {
            const showBox = !!item.header;

            return (
              <li
                key={getText(item.header || "", useCompact) || item.slug || idx}
                className={
                  showBox
                    ? "border rounded p-4 bg-white shadow-sm"
                    : undefined
                }
              >
                {(item.header || item.dates || item.where || item.establishment) && (
                  <div className="flex justify-between items-center mb-1">
                    <div>
                      {(item.header || item.establishment) && (
                        <span className="font-bold">
                          {item.header && getText(item.header, useCompact)}
                          {item.header && item.establishment && " - "}
                          {item.establishment && getText(item.establishment, useCompact)}
                        </span>
                      )}
                      {item.where && (
                        <span className="text-gray-500 ml-2">
                          {item.where}
                        </span>
                      )}
                    </div>
                    {item.dates && <span className="text-gray-600">{getText(item.dates, useCompact)}</span>}
                  </div>
                )}
                {item.links && item.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {item.links.map((link, i) =>
                      <a
                        key={i}
                        href={link.url}
                        className="text-blue-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {getText(link.label, useCompact)}
                      </a>
                    )}
                  </div>
                )}
                {Array.isArray(item.description) && item.description.length > 0 && (
                  <div>
                    {item.description
                      .filter(block => isVisible(block.id))
                      .map((block, i) => {
                        if (block.type === "paragraph") {
                          return (
                            <p key={i} className="text-gray-700 mb-2">
                              {getText(block.content as string, useCompact)}
                            </p>
                          );
                        }
                        if (block.type === "list" && Array.isArray(block.content)) {
                          const isHorizontal = !!block.isHorizontal;
                          return (
                            <ul
                              key={i}
                              className={
                                isHorizontal
                                  ? "flex flex-wrap gap-x-16 text-gray-800 mb-2 ml-2 list-disc list-inside"
                                  : "list-disc text-gray-800 mb-2 ml-2 list-inside"
                              }
                            >
                              {(block.content as CustomString[])
                                .filter(desc => isVisible(desc.id))
                                .map((desc, j) => (
                                  <li
                                    key={j}
                                    className={
                                      "list-item" +
                                      (!isHorizontal && desc.isIndented ? " ml-8" : "")
                                    }
                                  >
                                    {getText(desc, useCompact)}
                                  </li>
                                ))}
                            </ul>
                          );
                        }
                        return null;
                      })}
                  </div>
                )}
                {item.images && item.images.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {item.images
                      .filter(img => isVisible(img.id))
                      .map((img, i) => (
                        <img
                          key={img.id || i}
                          src={img.url}
                          alt={getText(item.header || "", useCompact) || `image-${i}`}
                          className="h-16 rounded"
                        />
                      ))}
                  </div>
                )}
              </li>
            );
          })}
      </ul>
    </section>
  ) : null;
}

export default function About() {
  const [useCompact, setUseCompact] = useState(false);
  const [visibleIds, setVisibleIds] = useState<Record<string, boolean>>({});
  const [filtersCollapsed, setFiltersCollapsed] = useState(true);

  const handleToggle = (id: string) => {
    setVisibleIds((prev) => ({ ...prev, [id]: prev[id] === false }));
  };

  // Find the first section with a title to get the title
  const firstSectionWithTitle = PROFILE_SECTIONS.find(section => section.title);
  const title = firstSectionWithTitle?.title;

  return (
    <main className="p-8">
      <div className="mb-6">
        <div className="flex items-center cursor-pointer select-none" onClick={() => setFiltersCollapsed(v => !v)}>
          <button
            aria-label={filtersCollapsed ? "Expand Filters" : "Collapse Filters"}
            className="mr-2 text-xs"
            style={{ width: 18 }}
            tabIndex={-1}
            type="button"
          >
            {filtersCollapsed ? "▶" : "▼"}
          </button>
          <h2 className="text-lg font-semibold mb-2 m-0">Filters</h2>
        </div>
        {!filtersCollapsed && (
          <div>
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
        )}
      </div>
      
      {title && (
        <TitleRenderer
          title={title}
          useCompact={useCompact}
          visibleIds={visibleIds}
        />
      )}
      
      {PROFILE_SECTIONS.map((section, idx) => (
        <SectionRenderer
          key={getText(section.header, useCompact) + idx}
          section={section}
          useCompact={useCompact}
          visibleIds={visibleIds}
        />
      ))}
    </main>
  );
}