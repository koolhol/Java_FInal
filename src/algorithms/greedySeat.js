export function greedySeat(seats) {
  // ALGORITHM START (Greedy)
  const center = Math.floor(seats.length / 2);
  let best = -1;
  let min = Infinity;

  seats.forEach((seat, idx) => {
    if (seat === 0) {
      const diff = Math.abs(center - idx);
      if (diff < min) {
        min = diff;
        best = idx;
      }
    }
  });

  return best;
  // ALGORITHM END
}
