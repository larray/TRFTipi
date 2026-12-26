import path from "node:path";
import fs from "node:fs/promises";
import YAML from "yaml";

// Run by Renovate after it changes an image tag. Bumps tipi_version and
// updated_at, and sets version when the image belongs to the main service, or
// to the service named by a "# runtipi-version-service: <name>" comment.
const [packageFile, depName, newValue] = process.argv.slice(2);

type Service = { image?: string; "x-runtipi"?: { is_main?: boolean } };

const isVersionImage = async () => {
  const text = await fs.readFile(packageFile!, "utf-8");
  const named = /^# runtipi-version-service: *(\S+)/m.exec(text)?.[1];
  const services = Object.entries<Service>(YAML.parse(text).services);

  return services.some(
    ([name, service]) =>
      (named ? name === named : service["x-runtipi"]?.is_main) && service.image?.startsWith(`${depName}:`),
  );
};

// Edits only the value, so the rest of the file keeps its formatting.
const setValue = (json: string, key: string, value: (old: string) => string) => {
  const pattern = new RegExp(`("${key}"\\s*:\\s*)("[^"]*"|\\d+)`);
  if (!pattern.test(json)) {
    throw new Error(`"${key}" not found in config.json`);
  }
  return json.replace(pattern, (_, prefix, old) => prefix + value(old));
};

const updateAppConfig = async () => {
  const configPath = path.join(path.dirname(packageFile!), "config.json");
  let config = await fs.readFile(configPath, "utf-8");

  config = setValue(config, "tipi_version", (old) => String(Number(old) + 1));
  config = setValue(config, "updated_at", () => String(Date.now()));
  if (await isVersionImage()) {
    config = setValue(config, "version", () => JSON.stringify(newValue));
  }

  await fs.writeFile(configPath, config);
};

if (!packageFile || !depName || !newValue) {
  console.error("Usage: bun update-config.ts <packageFile> <depName> <newValue>");
  process.exit(1);
}
await updateAppConfig();
