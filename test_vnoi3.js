
const urls = [
  'https://wiki.vnoi.info/algo/graph-theory/depth-first-search-tree',
  'https://wiki.vnoi.info/algo/graph-theory/dfs',
  'https://vnoi.info/wiki/algo/graph-theory/depth-first-search-tree',
  'https://vnoi.info/wiki/algo/graph-theory/dfs',
  'https://vnoi.info/wiki/algo/basic/ternary-search',
  'https://vnoi.info/wiki/algo/trick/meet-in-the-middle',
  'https://vnoi.info/wiki/algo/data-structures/queue',
  'https://wiki.vnoi.info/algo/trick/meet-in-the-middle'
];

async function check() {
  for (const url of urls) {
    const res = await fetch(url, {method: 'HEAD'});
    console.log(res.status + ' : ' + url);
  }
}
check();

