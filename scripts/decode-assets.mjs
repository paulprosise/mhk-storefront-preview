import fs from "node:fs";
import path from "node:path";

const b64Root = path.join(process.cwd(), "assets-b64");
if (fs.existsSync(b64Root)) {
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        walk(full);
      } else if (ent.name.endsWith(".b64")) {
        const rel = path.relative(b64Root, full).slice(0, -4);
        const dest = path.join(process.cwd(), "public", rel);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        const raw = fs.readFileSync(full, "utf8").trim();
        fs.writeFileSync(dest, Buffer.from(raw, "base64"));
      }
    }
  };
  walk(b64Root);
}
