
const urls = [
'https://wiki.vnoi.info/algo/graph/shortest-path',
'https://wiki.vnoi.info/algo/data-structures/segment-tree',
'https://wiki.vnoi.info/algo/data-structures/binary-search-tree',
'https://wiki.vnoi.info/algo/sorting',
'https://wiki.vnoi.info/algo/searching/binary-search',
'https://wiki.vnoi.info/algo/searching/ternary-search',
'https://wiki.vnoi.info/algo/searching/meet-in-the-middle',
'https://wiki.vnoi.info/algo/string/hashing',
'https://wiki.vnoi.info/algo/string/hash-collision',
'https://wiki.vnoi.info/algo/data-structures/queue'
];

async function check() {
  for (const url of urls) {
    const res = await fetch(url, {method: 'HEAD'});
    console.log(res.status + ' : ' + url);
  }
}
check();

