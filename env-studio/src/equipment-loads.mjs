import { ENERGY_SCHEDULE_PRESETS } from './energy-schedules.mjs';

// Wattages are editable design-load estimates per unit.
export const equipmentPresets = {
  Laptop: 50, 'Desktop computer': 150, Monitor: 25, Television: 100,
  Refrigerator: 150, Microwave: 1200, Kettle: 1800, 'Washing machine': 500,
  Printer: 350, Photocopier: 800, 'Coffee maker': 1000, 'Office server': 400,
};

export function equipmentWatts(input, area) {
  if (!input) return 0;
  if (input.mode === 'count') return input.count || 0;
  if (input.mode === 'list') return input.rows.reduce((w, row) => w + row.count * row.watts, 0);
  return area * (input.density || 0);
}

export function equipmentDensities(zones, areas, buildingProps, levelInputs, category='equipment') {
  const inputKey=category+'Input';
  const field=category==='occupancy'?'occupancyDensity':category+'PowerDensity';
  const levelAreas = new Map();
  let totalArea = 0;
  for (const zone of zones) {
    const area = areas[zone.id];
    totalArea += area;
    const level = zone.levelIdx ?? 0;
    levelAreas.set(level, (levelAreas.get(level) || 0) + area);
  }
  const result = {};
  for (const zone of zones) {
    const local = zone.energyProps || {};
    const level = zone.levelIdx ?? 0;
    const area = areas[zone.id];
    if (!buildingProps[inputKey] && !levelInputs[level] && !local[inputKey]) continue;
    const bySchedule = { inherited:0 };
    function addScope(input, scopeArea, fallback = 0) {
      if (input?.mode !== 'list') {
        bySchedule.inherited += input ? (scopeArea ? equipmentWatts(input,scopeArea)/scopeArea : 0) : fallback;
        return;
      }
      if (!scopeArea) return;
      for (const row of input.rows) {
        const key = Object.hasOwn(ENERGY_SCHEDULE_PRESETS,row.schedule) ? row.schedule : 'inherited';
        bySchedule[key] = (bySchedule[key] || 0) + row.count * row.watts / scopeArea;
      }
    }
    addScope(buildingProps[inputKey], totalArea, buildingProps[field]);
    addScope(levelInputs[level], levelAreas.get(level));
    addScope(local[inputKey], area, local[field]);
    result[zone.id] = bySchedule;
  }
  return result;
}
