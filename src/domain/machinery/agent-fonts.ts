/**
 * The fonts an agent run installs, and the writing systems it has to be able to draw.
 *
 * Every file is static and fetched from a fixed commit, and its sha256 is checked
 * before it is used. Variable fonts would be smaller, but whether resvg and
 * LibreOffice draw their weights correctly has not been checked.
 *
 * Cyrillic and Greek have no file here: the DejaVu fonts already on the runner draw
 * them. They are checked like the others.
 */
import { createHash } from "node:crypto";

export interface FontFile {
  readonly name: string;
  readonly url: string;
  readonly sha256: string;
}

export interface WritingSystem {
  /** How the agent is told about it. */
  readonly name: string;
  /** The language `fc-list :lang=` is asked about. */
  readonly lang: string;
}

const CJK = "https://raw.githubusercontent.com/notofonts/noto-cjk/523d033d6cb47f4a80c58a35753646f5c3608a78/Sans/OTC";
const NOTO = "https://raw.githubusercontent.com/notofonts/notofonts.github.io/fd17544827d0f0b9bb0c4c062f157bc2b324eea2/fonts";

export const AGENT_FONTS: readonly FontFile[] = [
  {
    name: "NotoSansCJK-Regular.ttc",
    url: `${CJK}/NotoSansCJK-Regular.ttc`,
    sha256: "b76b0433203017ca80401b2ee0dd69350349871c4b19d504c34dbdd80541690a",
  },
  {
    name: "NotoSansCJK-Bold.ttc",
    url: `${CJK}/NotoSansCJK-Bold.ttc`,
    sha256: "faa5f3656a78b2e2d450d27fe8382c778bc2b6bb5ea29c986664a6a435056ceb",
  },
  {
    name: "NotoSansArabic-Regular.ttf",
    url: `${NOTO}/NotoSansArabic/hinted/ttf/NotoSansArabic-Regular.ttf`,
    sha256: "bdff3e5659d67e67def05b33f749683b9376ae819d65d3dd62ac4640b3aaef48",
  },
  {
    name: "NotoSansArabic-Bold.ttf",
    url: `${NOTO}/NotoSansArabic/hinted/ttf/NotoSansArabic-Bold.ttf`,
    sha256: "4e5462d2e8be880317b9f49b5b2da109ddb6a3563d91cc604b67f3535832a555",
  },
  {
    name: "NotoSansHebrew-Regular.ttf",
    url: `${NOTO}/NotoSansHebrew/hinted/ttf/NotoSansHebrew-Regular.ttf`,
    sha256: "cdefaf8efd47045f6820928eba84db5bed7557539328952b5f828315485e02ee",
  },
  {
    name: "NotoSansHebrew-Bold.ttf",
    url: `${NOTO}/NotoSansHebrew/hinted/ttf/NotoSansHebrew-Bold.ttf`,
    sha256: "da9226e886c245a7e11673c24dec82bded64d8574c1e1f03983bf89297d2aaa8",
  },
  {
    name: "NotoSansThai-Regular.ttf",
    url: `${NOTO}/NotoSansThai/hinted/ttf/NotoSansThai-Regular.ttf`,
    sha256: "61cf814eec46b294d6ea4401ac295d0cecd5207bd2331dcc5a15e7301d30ee44",
  },
  {
    name: "NotoSansThai-Bold.ttf",
    url: `${NOTO}/NotoSansThai/hinted/ttf/NotoSansThai-Bold.ttf`,
    sha256: "2ac6c6e8a478e23b15f76e4894af1fa2210f8f350e4e6e54aad530bec03efbfb",
  },
  {
    name: "NotoSansDevanagari-Regular.ttf",
    url: `${NOTO}/NotoSansDevanagari/hinted/ttf/NotoSansDevanagari-Regular.ttf`,
    sha256: "4e3c66638958c3e2ab5d37f47a8deb89fffeb7be9985c665a519bbc7ba762313",
  },
  {
    name: "NotoSansDevanagari-Bold.ttf",
    url: `${NOTO}/NotoSansDevanagari/hinted/ttf/NotoSansDevanagari-Bold.ttf`,
    sha256: "6a09c8d797cfc803d32cdc731e809424d74cbaff59f503de34ade421a08e5bc2",
  },
  {
    name: "NotoSansBengali-Regular.ttf",
    url: `${NOTO}/NotoSansBengali/hinted/ttf/NotoSansBengali-Regular.ttf`,
    sha256: "b55c62ee531e3214da6c0701daecea89a52ba42db7d8206b92e6b51f397a3193",
  },
  {
    name: "NotoSansBengali-Bold.ttf",
    url: `${NOTO}/NotoSansBengali/hinted/ttf/NotoSansBengali-Bold.ttf`,
    sha256: "923c6a4c2eb618a57ed83f4bca855b4f5287b87906a4d9df40a2ffa8ebd8c2e8",
  },
  {
    name: "NotoSansTamil-Regular.ttf",
    url: `${NOTO}/NotoSansTamil/hinted/ttf/NotoSansTamil-Regular.ttf`,
    sha256: "3c0a186feb3c63c7f6d63e1511dcdc144e745ae09b98e217c83f3e317974f6f9",
  },
  {
    name: "NotoSansTamil-Bold.ttf",
    url: `${NOTO}/NotoSansTamil/hinted/ttf/NotoSansTamil-Bold.ttf`,
    sha256: "683682d585698b8b44da066d4903762d8aaa471bdffb919ac869753689ba3950",
  },
  {
    name: "NotoSansTelugu-Regular.ttf",
    url: `${NOTO}/NotoSansTelugu/hinted/ttf/NotoSansTelugu-Regular.ttf`,
    sha256: "b274780b69d1d23fe84b55e809a152cb2ac5306d33864b1f87622f6971871aae",
  },
  {
    name: "NotoSansTelugu-Bold.ttf",
    url: `${NOTO}/NotoSansTelugu/hinted/ttf/NotoSansTelugu-Bold.ttf`,
    sha256: "ec98c4f82abfe52ebe00be298d39c469deb86cf027929987759ba1eab361fbb4",
  },
];

export const WRITING_SYSTEMS: readonly WritingSystem[] = [
  { name: "Japanese", lang: "ja" },
  { name: "Simplified Chinese", lang: "zh-cn" },
  { name: "Traditional Chinese", lang: "zh-tw" },
  { name: "Korean", lang: "ko" },
  { name: "Arabic", lang: "ar" },
  { name: "Hebrew", lang: "he" },
  { name: "Thai", lang: "th" },
  { name: "Devanagari (Hindi)", lang: "hi" },
  { name: "Bengali", lang: "bn" },
  { name: "Tamil", lang: "ta" },
  { name: "Telugu", lang: "te" },
  { name: "Cyrillic", lang: "ru" },
  { name: "Greek", lang: "el" },
];

/** The Actions cache key of the downloaded files. */
export function agentFontsKey(fonts: readonly FontFile[]): string {
  return `atomaton-fonts-${createHash("sha256").update(JSON.stringify(fonts)).digest("hex").slice(0, 32)}`;
}
