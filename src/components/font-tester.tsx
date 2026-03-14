import { useState, useEffect } from "react";

const FONTS_LIST = [
  "Roboto",
  "Open Sans",
  "Montserrat",
  "Playfair Display",
  "Lobster",
];

export default function FontTester() {
  const [selectedFont, setSelectedFont] = useState("Roboto");

  useEffect(() => {
    const linkId = "dynamic-google-fonts";
    let link = document.getElementById(linkId) as HTMLLinkElement;

    // Create the link tag if it doesn't exist
    if (!link) {
      link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }

    // Format font name for URL (spaces become +)
    const fontUrlParam = selectedFont.replace(/\s+/g, "+");
    link.href = `https://fonts.googleapis.com/css2?family=${fontUrlParam}:wght@400;700&display=swap`;
  }, [selectedFont]);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Vite Font Tester</h2>

      <select
        value={selectedFont}
        onChange={(e) => setSelectedFont(e.target.value)}
        style={{ padding: "10px", fontSize: "16px", marginBottom: "20px" }}
      >
        {FONTS_LIST.map((f) => (
          <option key={f} value={f}>
            {f}
          </option>
        ))}
      </select>

      <div
        style={{
          fontFamily: `'${selectedFont}', sans-serif`,
          fontSize: "2rem",
          marginTop: "20px",
          border: "1px solid #ddd",
          padding: "20px",
        }}
      >
        The quick brown fox jumps over the lazy dog.
      </div>
    </div>
  );
}
