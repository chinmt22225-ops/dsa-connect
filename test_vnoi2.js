
const urls = [
  'https://wiki.vnoi.info/algo/graph-theory/breadth-first-search',
  'https://wiki.vnoi.info/algo/graph-theory/depth-first-search',
  'https://wiki.vnoi.info/algo/data-structures/binary-search-tree',
  'https://wiki.vnoi.info/algo/data-structures/bst',
  'https://vnoi.info/wiki/algo/data-structures/bst',
  'https://wiki.vnoi.info/algo/basic/sorting',
  'https://wiki.vnoi.info/algo/basic/Ternary-Search',
  'https://wiki.vnoi.info/algo/trick/meet-in-the-middle',
  'https://wiki.vnoi.info/algo/data-structures/queue'
];

async function check() {
  for (const url of urls) {
    const res = await fetch(url, {method: 'HEAD'});
    console.log(res.status + ' : ' + url);
  }
}
check();

