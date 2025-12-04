// Warehouse code to friendly name mapping
export const WAREHOUSE_LABELS = {
  A: '진주 가좌점',
  B: '진주 호탄점',
};

/**
 * Convert a warehouse code like "A" or "B" into a user-friendly label.
 * Falls back to the original value when the code is unknown.
 */
export const formatWarehouseName = (code) => {
  if (!code) return '-';
  const normalized = String(code).trim();
  return WAREHOUSE_LABELS[normalized] || normalized;
};

export const warehouseOptions = [
  { value: 'A', label: WAREHOUSE_LABELS.A },
  { value: 'B', label: WAREHOUSE_LABELS.B },
];
