// Tells Bing and Yandex about changed pages. Run after a production deploy is live:
//   npm run indexnow                 (pages whose lastmod is the newest date in the sitemap)
//   npm run indexnow -- /about/ ...  (only these paths)
const KEY = "bc31f935227d68e26b5b682d92b326fb";
const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gaurav-topaz-three.vercel.app").replace(/\/$/, "");

const paths = process.argv.slice(2);
let urlList = paths.map((path) => new URL(path, SITE).toString());
if (!urlList.length) {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  const rows = [...xml.matchAll(/<loc>([^<]+)<\/loc>.*?<lastmod>([^<]+)<\/lastmod>/gs)].map((m) => [m[1], m[2]]);
  const newest = rows.map((r) => r[1]).sort().at(-1);
  urlList = rows.filter((r) => r[1] === newest).map((r) => r[0]);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
if (!res.ok) process.exit(1);
