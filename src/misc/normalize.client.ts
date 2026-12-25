import { UAParser } from "ua-parser-js";

function slug(value: string | undefined): string{
  const s = (value || "").trim().toLowerCase().replace(/\s+/g, "-");
  return s || "unknown";
}

function majorOf(version: string | undefined, explicitMajor: string | undefined): string{
  if (explicitMajor && /^\d+$/.test(explicitMajor)) return explicitMajor;
  const m = (version ?? "").match(/^(\d+)/);
  return m?.[1] ?? "0";
}




export function normalizeClient(ua: string): string | null{
  if (!ua?.trim() || ua === "unknown") return null;

  const parser = new UAParser();
  parser.setUA(ua);
  const {browser, os} = parser.getResult();

 
  const browserName = slug(browser.name);
  const osName = slug(os.name);

  if (browserName === "unknown" || osName === "unknown") return null;

  const browserMajor = majorOf(browser.version, (browser as {major?: string}).major);
  const osMajor = majorOf(os.version, (os as {major?: string}).major);

  return `${browserName}|${browserMajor}|${osName}|${osMajor}`;
}