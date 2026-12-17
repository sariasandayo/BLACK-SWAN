// 役割のアイコン（SVG。色は CSS の .role-<役割> で付ける）
//
// 役割のキーは config の roles と同じ。知らない役割は丸だけ出す。

const PATHS = {
  // 観測者：レンズ（目）
  hero: '<path d="M2 12c2.6-4.4 6-6.6 10-6.6s7.4 2.2 10 6.6c-2.6 4.4-6 6.6-10 6.6S4.6 16.4 2 12z"/><circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
  // 射手：照準
  shooter: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
  // 盾役：盾
  tank: '<path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z"/><path d="M12 6.5v11"/>',
  // 衛生兵：十字
  medic: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 7.5v9M7.5 12h9"/>',
  // 斥候：方位磁針（北の針を塗る）
  scout: '<circle cx="12" cy="12" r="9"/><path d="M12 6.2l2.6 5.8-2.6 5.8-2.6-5.8z"/><path d="M12 6.2l2.6 5.8H9.4z" fill="currentColor"/>',
};

export function roleIcon(role, size = 28) {
  const body = PATHS[role] ?? '<circle cx="12" cy="12" r="8"/>';
  return `<span class="role-icon role-${role}" style="width:${size}px;height:${size}px" aria-hidden="true"><svg viewBox="0 0 24 24" width="${Math.round(size * 0.66)}" height="${Math.round(size * 0.66)}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body}</svg></span>`;
}

// 敵の型の図案（戦闘の札に付ける。色は CSS の .t-<型> で付ける）
const ENEMY_PATHS = {
  // 装甲型：重なった装甲板
  armored: '<path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1z"/><path d="M12 7.2l4.2 2.4v4.8L12 16.8l-4.2-2.4V9.6z"/>',
  // 群体型：寄り集まった粒
  swarm: '<circle cx="7.5" cy="8" r="2.2"/><circle cx="16" cy="7" r="2"/><circle cx="12" cy="13" r="2.4"/><circle cx="6.5" cy="17" r="1.8"/><circle cx="17" cy="16.5" r="2.1"/>',
  // 再生型：巻き戻る輪と核
  regen: '<path d="M19 12a7 7 0 1 1-2.05-4.95"/><path d="M19.6 4.3v3.8h-3.8"/><circle cx="12" cy="12" r="2.4"/>',
  // 位相型：ずれて重なる二つの輪
  phase: '<circle cx="9.5" cy="12" r="6"/><circle cx="14.5" cy="12" r="6" stroke-dasharray="2.2 2.2"/>',
};

export function enemyIcon(type, size = 16) {
  const body = ENEMY_PATHS[type];
  if (!body) return "";
  return `<svg class="enemy-icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}
