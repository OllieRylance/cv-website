import { useState } from 'react';
import { PROFILE_SECTIONS, ProfileItem, DescriptionBlock, CustomString, ImageItem } from '../data/about';

function IDTreeRenderer({
  visibleIds,
  onToggle,
}: {
  visibleIds: Record<string, boolean>;
  onToggle: (id: string) => void;
}) {
  const isVisible = (id: string) => visibleIds[id] !== false;

  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    PROFILE_SECTIONS.forEach(section => {
      initial[section.id] = true;
      section.items.forEach(item => {
        initial[item.id] = true;
        item.description?.forEach(block => {
          if (block.type === "list") {
            initial[block.id] = true;
            if (Array.isArray(block.content)) {
              (block.content as CustomString[]).forEach(desc => {
                if (desc && typeof desc === "object" && "id" in desc) {
                  initial[desc.id] = true;
                }
              });
            }
          }
        });
        item.images?.forEach(img => {
          initial[img.id] = true;
        });
      });
    });
    return initial;
  });

  const handleCollapse = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  function renderDescriptionBlocks(blocks: DescriptionBlock[] | undefined, indent: number, parentId: string) {
    if (!blocks) return null;
    return (
      <div style={{ marginLeft: indent * 16 }}>
        {blocks.map((block, i) => (
          <div key={block.id || i}>
            <div className="flex items-center">
              {block.type === "list" && (
                <button
                  className="mr-1 text-xs"
                  onClick={() => handleCollapse(block.id)}
                  aria-label={collapsed[block.id] ? "Expand" : "Collapse"}
                  style={{ width: 18 }}
                >
                  {collapsed[block.id] ? "▶" : "▼"}
                </button>
              )}
              <span className="text-xs text-gray-500">desc:</span>
              <span className="font-mono ml-1">{block.id}</span>
              <span className="text-xs text-gray-400 ml-1">({block.type})</span>
              <label className="ml-2 text-xs">
                <input
                  type="checkbox"
                  checked={isVisible(block.id)}
                  onChange={() => onToggle(block.id)}
                  className="align-middle"
                />{" "}
                show
              </label>
            </div>
            {block.type === "list" && Array.isArray(block.content) && !collapsed[block.id] && (
              <div>
                {(block.content as CustomString[]).map((item, j) => (
                  <div key={item.id || j} style={{ marginLeft: 18 }}>
                    <span className="text-xs text-gray-500">list-item:</span>
                    <span className="font-mono ml-1">{item.id}</span>
                    <label className="ml-2 text-xs">
                      <input
                        type="checkbox"
                        checked={isVisible(item.id)}
                        onChange={() => onToggle(item.id)}
                        className="align-middle"
                      />{" "}
                      show
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  function renderImages(images: ImageItem[] | undefined, indent: number) {
    if (!images) return null;
    return (
      <div style={{ marginLeft: indent * 16 }}>
        {images.map((img, i) => (
          <div key={img.id || i} className="flex items-center">
            <span className="text-xs text-gray-500">image:</span>
            <span className="font-mono ml-1">{img.id}</span>
            <label className="ml-2 text-xs">
              <input
                type="checkbox"
                checked={isVisible(img.id)}
                onChange={() => onToggle(img.id)}
                className="align-middle"
              />{" "}
              show
            </label>
          </div>
        ))}
      </div>
    );
  }

  function renderItems(items: ProfileItem[], indent: number, parentId: string) {
    return (
      <div style={{ marginLeft: indent * 16 }}>
        {items.map((item) => (
          <div key={item.id}>
            <div className="flex items-center">
              <button
                className="mr-1 text-xs"
                onClick={() => handleCollapse(item.id)}
                aria-label={collapsed[item.id] ? "Expand" : "Collapse"}
                style={{ width: 18 }}
              >
                {collapsed[item.id] ? "▶" : "▼"}
              </button>
              <span className="text-xs text-gray-500">item:</span>
              <span className="font-mono ml-1">{item.id}</span>
              <label className="ml-2 text-xs">
                <input
                  type="checkbox"
                  checked={isVisible(item.id)}
                  onChange={() => onToggle(item.id)}
                  className="align-middle"
                />{" "}
                show
              </label>
            </div>
            {!collapsed[item.id] && (
              <>
                {renderDescriptionBlocks(item.description, indent + 1, item.id)}
                {renderImages(item.images, indent + 1)}
              </>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <section className="mb-8">
      <div>
        {PROFILE_SECTIONS.map((section) => (
          <div key={section.id} style={{ marginBottom: 8 }}>
            <div className="flex items-center">
              <button
                className="mr-1 text-xs"
                onClick={() => handleCollapse(section.id)}
                aria-label={collapsed[section.id] ? "Expand" : "Collapse"}
                style={{ width: 18 }}
              >
                {collapsed[section.id] ? "▶" : "▼"}
              </button>
              <span className="text-xs text-gray-500">section:</span>
              <span className="font-mono ml-1">{section.id}</span>
              <label className="ml-2 text-xs">
                <input
                  type="checkbox"
                  checked={isVisible(section.id)}
                  onChange={() => onToggle(section.id)}
                  className="align-middle"
                />{" "}
                show
              </label>
            </div>
            {!collapsed[section.id] && renderItems(section.items, 1, section.id)}
          </div>
        ))}
      </div>
    </section>
  );
}

export default IDTreeRenderer;
