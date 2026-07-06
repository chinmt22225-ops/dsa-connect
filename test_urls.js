
const urls = [
  'https://wiki.vnoi.info/algo/graph-theory/shortest-path',
  'https://wiki.vnoi.info/algo/data-structures/segment-tree-basic',
  'https://wiki.vnoi.info/algo/data-structures/binary-search-tree',
  'https://wiki.vnoi.info/algo/data-structures/bst',
  'https://wiki.vnoi.info/algo/basic/Binary-Search',
  'https://wiki.vnoi.info/algo/string/hash',
  'https://wiki.vnoi.info/algo/data-structures/queue',
  'https://wiki.vnoi.info/algo/graph/basic-traversals'
];

async function check() {
  for (const url of urls) {
    try {
      const res = await fetch(url, {method: 'HEAD'});
      console.log(res.status + ' : ' + url);
    } catch(e) {
      console.log('Error : ' + url);
    }
  }
}
check();

