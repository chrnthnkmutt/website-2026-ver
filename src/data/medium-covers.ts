const feedUrl = 'https://medium.com/feed/@boatchrnthn';

// Keep verified covers available when the feed is unreachable or older posts roll off it.
const savedCovers = new Map([
  ['4928398837d8', 'https://cdn-images-1.medium.com/max/1024/1*zVSG3kqhr59EbsaSsghWpA.png'],
  ['2cad9261befc', 'https://cdn-images-1.medium.com/max/1024/1*biqYpGNJBZyt9Y2jmtj79A.png'],
  ['cf2b21427cc2', 'https://cdn-images-1.medium.com/max/1024/1*EE4UK7HzMkPAxqpklTJUXQ.png'],
  ['c20e38044908', 'https://cdn-images-1.medium.com/max/1024/1*k2xeYjRXHmqvcRa0zL7iQg.png'],
  ['a360e91a5cc0', 'https://cdn-images-1.medium.com/max/1024/1*AlTbzylbi6zUqkafXrzrQw.png'],
  ['64ee063abd5d', 'https://cdn-images-1.medium.com/max/1024/1*upeojME-h-iXbR1UjULagw.png'],
]);

function postId(url?: string) {
  return url?.match(/^https:\/\/medium\.com\/[^?#]*[-/]([a-f0-9]{12})(?=[?#]|$)/i)?.[1]?.toLowerCase();
}

async function loadCovers() {
  const covers = new Map(savedCovers);
  try {
    const response = await fetch(feedUrl, { signal: AbortSignal.timeout(3000) });
    if (!response.ok) return covers;

    const feed = await response.text();
    for (const [item] of feed.matchAll(/<item>[\s\S]*?<\/item>/g)) {
      const id = postId(item.match(/<link>\s*(.*?)\s*<\/link>/)?.[1]);
      const body = item.match(/<content:encoded>\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*<\/content:encoded>/)?.[1];
      const image = body?.match(/<img\b[^>]*?\s+src=(["'])(https:\/\/[^"']+)\1/i)?.[2];
      if (id && image) covers.set(id, image.replaceAll('&amp;', '&'));
    }
  } catch {
    // Building the homepage should still work without Medium.
  }
  return covers;
}

let coversPromise: ReturnType<typeof loadCovers> | undefined;

export async function getMediumCoverLookup() {
  const covers = await (coversPromise ??= loadCovers());
  return (url?: string) => covers.get(postId(url) ?? '');
}
