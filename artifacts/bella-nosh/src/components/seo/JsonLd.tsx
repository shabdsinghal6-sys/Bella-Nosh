import { useEffect } from "react";

interface JsonLdProps {
  schema: Record<string, unknown>;
  id?: string;
}

export function JsonLd({ schema, id }: JsonLdProps) {
  useEffect(() => {
    const scriptId = `json-ld-${id ?? Math.random().toString(36).slice(2, 9)}`;
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = scriptId;
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [JSON.stringify(schema), id]);

  return null;
}
