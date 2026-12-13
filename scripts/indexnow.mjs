// Tells Bing (and through IndexNow, Yandex, Naver, Seznam and others) that pages changed,
// so ChatGPT search and Copilot, which use Bing's index, pick them up fast.
// Run after a deploy:  node scripts/indexnow.mjs            (every URL in the live sitemap)
//                      node scripts/indexnow.mjs /blog/x /   (only these paths)
const KEY = '0da98367227af7bb4c58a28a5214805f' // also served at https://aireplo.com/0da98367227af7bb4c58a28a5214805f.txt
const HOST = 'aireplo.com'

const paths = process.argv.slice(2)
let urlList
if (paths.length) {
  urlList = paths.map((p) => 'https://' + HOST + (p.startsWith('/') ? p : '/' + p))
} else {
  const xml = await (await fetch('https://' + HOST + '/sitemap.xml')).text()
  urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: 'https://' + HOST + '/' + KEY + '.txt', urlList }),
})
console.log('IndexNow:', res.status, res.statusText, '·', urlList.length, 'URLs')
// 200/202 = accepted. 403 = key file not reachable yet (wait for the deploy). 422 = URL not on this host.
