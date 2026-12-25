const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/**
 * Convert fenced ```mermaid blocks into raw pre elements before Shiki runs.
 * Mermaid CLI-side rendering then replaces each pre.mermaid with an SVG.
 */
export default function remarkMermaid() {
  return (tree) => {
    const visit = (node) => {
      if (!node || typeof node !== "object") return;

      if (node.type === "code" && node.lang === "mermaid") {
        node.type = "html";
        node.value = `<pre class="mermaid">${escapeHtml(node.value)}</pre>`;
        delete node.lang;
        delete node.meta;
        return;
      }

      if (Array.isArray(node.children)) {
        node.children.forEach(visit);
      }
    };

    visit(tree);
  };
}
