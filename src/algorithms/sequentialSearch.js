// 📌 순차 탐색 (Sequential Search)
// 리스트 처음부터 끝까지 순서대로 비교하며 검색하기
export function sequentialSearch(list, keyword) {
  // ALGORITHM START
  for (let i = 0; i < list.length; i++) {
    if (list[i].title.includes(keyword)) {
      return list[i];
    }
  }
  // ALGORITHM END
  return null;
}
