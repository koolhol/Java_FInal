// 📌 영화관 좌석 추천 (그리디 알고리즘)
// 1) 2명씩 묶음 먼저 → 가장 중앙에서 가까운 연속 좌석부터 선택
// 2) 남은 1명은 중앙과 가장 가까운 빈 좌석 선택

export function greedyRecommendSeats(seats, people) {
  const n = seats.length;

  const pairs = Math.floor(people / 2);
  const single = people % 2;

  const result = [];
  const temp = [...seats];

  const center = Math.floor(n / 2);

  // 중앙 기준으로 가까운 순서로 정렬
  const order = [...Array(n).keys()].sort(
    (a, b) => Math.abs(a - center) - Math.abs(b - center)
  );

  // ● Step1: 2인 연속좌석 추천
  let foundPairs = 0;

  for (let idx of order) {
    if (foundPairs >= pairs) break;

    if (idx < n - 1 && temp[idx] === 0 && temp[idx + 1] === 0) {
      result.push([idx, idx + 1]);
      temp[idx] = temp[idx + 1] = 1;
      foundPairs++;
    }
  }

  // ● Step2: 홀수 1명
  if (single === 1) {
    let best = -1;
    let minDiff = Infinity;

    for (let i = 0; i < n; i++) {
      if (temp[i] === 0) {
        const diff = Math.abs(i - center);
        if (diff < minDiff) {
          minDiff = diff;
          best = i;
        }
      }
    }

    if (best !== -1) result.push([best]);
  }

  return result;
}
