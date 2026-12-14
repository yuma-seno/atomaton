const want: [string, string][] = [
  ["v0.42.0", "https://github.com/yuma-seno/atomaton/releases/download/v0.42.0/atomaton-delivery.zip"],
  ["v0.42.1", "https://github.com/yuma-seno/atomaton/releases/download/v0.42.1/atomaton-delivery.zip"],
];
for (const [tag, url] of want) {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) { console.log(tag, "HTTP", res.status); continue; }
  const buf = new Uint8Array(await res.arrayBuffer());
  await Bun.write(`${tag}.zip`, buf);
  console.log(tag, buf.byteLength, "bytes");
}
