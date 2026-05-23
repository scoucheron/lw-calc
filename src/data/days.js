export const SPEEDUP_DENOMINATIONS = [
  { label: '1 min', minutes: 1 },
  { label: '5 min', minutes: 5 },
  { label: '10 min', minutes: 10 },
  { label: '30 min', minutes: 30 },
  { label: '1 hr', minutes: 60 },
  { label: '3 hr', minutes: 180 },
  { label: '8 hr', minutes: 480 },
  { label: '24 hr', minutes: 1440 },
]

// action types:
//   quantity  — user enters a count; score = count * points
//   speedup   — user enters denomination counts + total minutes; score = totalMinutes * pointsPerMin
//   tiered    — user enters counts per level; each level has its own points value

export const DAYS = [
  {
    id: 1,
    name: 'Radar Training',
    actions: [
      { id: 'stamina', label: 'Use 1 Stamina', type: 'quantity', points: 375 },
      { id: 'radar_task', label: 'Complete 1 Radar Task', type: 'quantity', points: 30000 },
      { id: 'hero_exp', label: 'Use 660 Hero EXP Points (per batch)', type: 'quantity', points: 2.5, batchSize: 660 },
      { id: 'drone_battle_data', label: 'Use 1 Drone Battle Data Point', type: 'quantity', points: 7.5 },
      { id: 'drone_part', label: 'Use 1 Drone Part', type: 'quantity', points: 6250 },
      { id: 'diamond', label: 'Buy 1 Diamond (pack)', type: 'quantity', points: 30 },
      { id: 'gather_food', label: 'Gather 100 Food', type: 'quantity', points: 50 },
      { id: 'gather_iron', label: 'Gather 100 Iron', type: 'quantity', points: 50 },
      { id: 'gather_coins', label: 'Gather 60 Coins', type: 'quantity', points: 50 },
      { id: 'chip_chest', label: 'Open 1 Chip Chest (+ 1 Premium Chip Material)', type: 'quantity', points: 2812.5 },
      { id: 'hero_shard_ur', label: 'Use 1 UR Hero Shard', type: 'quantity', points: 25000 },
      { id: 'hero_shard_ssr', label: 'Use 1 SSR Hero Shard', type: 'quantity', points: 8750 },
      { id: 'hero_shard_sr', label: 'Use 1 SR Hero Shard', type: 'quantity', points: 2500 },
    ],
  },
  {
    id: 2,
    name: 'Base Expansion',
    actions: [
      { id: 'construction_speedup', label: 'Construction Speed-up', type: 'speedup', pointsPerMin: 150 },
      { id: 'building_power', label: 'Increase Building Power by 1pt', type: 'quantity', points: 30 },
      { id: 'trade_truck', label: 'Dispatch UR Trade Truck', type: 'quantity', points: 300000 },
      { id: 'secret_task', label: 'Perform 1 UR Secret Task', type: 'quantity', points: 225000 },
      { id: 'diamond', label: 'Buy 1 Diamond (pack)', type: 'quantity', points: 30 },
      { id: 'recruit_survivor', label: 'Recruit Survivor', type: 'quantity', points: 4500 },
      { id: 'armament_material', label: 'Use 1 Armament Material', type: 'quantity', points: 2.5 },
      { id: 'armament_core', label: 'Use 1 Armament Core', type: 'quantity', points: 6250 },
    ],
  },
  {
    id: 3,
    name: 'Age of Science',
    actions: [
      { id: 'research_speedup', label: 'Research Speed-up', type: 'speedup', pointsPerMin: 150 },
      { id: 'tech_power', label: 'Increase Tech Power by 1pt', type: 'quantity', points: 30 },
      { id: 'valor_badge', label: 'Use 1 Valor Badge', type: 'quantity', points: 750 },
      { id: 'radar_task', label: 'Complete 1 Radar Task', type: 'quantity', points: 30000 },
      { id: 'diamond', label: 'Buy 1 Diamond (pack)', type: 'quantity', points: 30 },
      { id: 'drone_chest_1', label: 'Lv.1 Drone Component Chest', type: 'quantity', points: 2750 },
      { id: 'drone_chest_2', label: 'Lv.2 Drone Component Chest', type: 'quantity', points: 8250 },
      { id: 'drone_chest_3', label: 'Lv.3 Drone Component Chest', type: 'quantity', points: 25000 },
      { id: 'drone_chest_4', label: 'Lv.4 Drone Component Chest', type: 'quantity', points: 75000 },
      { id: 'drone_chest_5', label: 'Lv.5 Drone Component Chest', type: 'quantity', points: 225000 },
      { id: 'drone_chest_6', label: 'Lv.6 Drone Component Chest', type: 'quantity', points: 675000 },
      { id: 'drone_chest_7', label: 'Lv.7 Drone Component Chest', type: 'quantity', points: 2025000 },
    ],
  },
  {
    id: 4,
    name: 'Train Heroes',
    actions: [
      { id: 'hero_recruit', label: 'Perform 1 Hero Recruitment', type: 'quantity', points: 4500 },
      { id: 'hero_exp', label: 'Use 660 Hero EXP Points (per batch)', type: 'quantity', points: 2.5, batchSize: 660 },
      { id: 'hero_shard_ur', label: 'Use 1 UR Hero Shard', type: 'quantity', points: 25000 },
      { id: 'hero_shard_ssr', label: 'Use 1 SSR Hero Shard', type: 'quantity', points: 8750 },
      { id: 'hero_shard_sr', label: 'Use 1 SR Hero Shard', type: 'quantity', points: 2500 },
      { id: 'skill_medal', label: 'Use 1 Skill Medal', type: 'quantity', points: 25 },
      { id: 'diamond', label: 'Buy 1 Diamond (pack)', type: 'quantity', points: 30 },
      { id: 'weapon_shard', label: 'Use 1 Exclusive Weapon Shard', type: 'quantity', points: 25000 },
    ],
  },
  {
    id: 5,
    name: 'Total Mobilization',
    actions: [
      { id: 'construction_speedup', label: 'Construction Speed-up', type: 'speedup', pointsPerMin: 150 },
      { id: 'research_speedup', label: 'Research Speed-up', type: 'speedup', pointsPerMin: 150 },
      { id: 'training_speedup', label: 'Training Speed-up', type: 'speedup', pointsPerMin: 150 },
      { id: 'radar_task', label: 'Complete 1 Radar Task', type: 'quantity', points: 30000 },
      { id: 'building_power', label: 'Increase Building Power by 1pt', type: 'quantity', points: 30 },
      { id: 'tech_power', label: 'Increase Tech Power by 1pt', type: 'quantity', points: 30 },
      { id: 'train_lv10', label: 'Train a Lv.10 Unit', type: 'quantity', points: 330 },
      { id: 'diamond', label: 'Buy 1 Diamond (pack)', type: 'quantity', points: 30 },
      { id: 'overlord_promo_shard', label: 'Use 1 Overlord Promotion Shard', type: 'quantity', points: 25000 },
      { id: 'overlord_guidebooks', label: 'Use 100 Overlord Training Guidebooks', type: 'quantity', points: 1562.5 },
      { id: 'overlord_certificate', label: 'Use 1 Overlord Training Certificate', type: 'quantity', points: 3750 },
      { id: 'overlord_bond_badge', label: 'Use 1 Overlord Bond Badge', type: 'quantity', points: 75000 },
      { id: 'overlord_skill_badge', label: 'Use 1 Overlord Skill Badge', type: 'quantity', points: 12.5 },
    ],
  },
  {
    id: 6,
    name: 'Enemy Buster',
    actions: [
      { id: 'construction_speedup', label: 'Construction Speed-up', type: 'speedup', pointsPerMin: 150 },
      { id: 'research_speedup', label: 'Research Speed-up', type: 'speedup', pointsPerMin: 150 },
      { id: 'training_speedup', label: 'Training Speed-up', type: 'speedup', pointsPerMin: 150 },
      { id: 'healing_speedup', label: 'Healing Speed-up', type: 'speedup', pointsPerMin: 150 },
      { id: 'trade_truck', label: 'Dispatch UR Trade Truck', type: 'quantity', points: 300000 },
      { id: 'secret_task', label: 'Perform 1 UR Secret Task', type: 'quantity', points: 225000 },
      { id: 'diamond', label: 'Buy 1 Diamond (pack)', type: 'quantity', points: 30 },
      {
        id: 'rival_kills',
        label: 'Rival Alliance Units Killed',
        type: 'tiered',
        tiers: [
          { level: 1, points: 30 },
          { level: 2, points: 45 },
          { level: 3, points: 60 },
          { level: 4, points: 75 },
          { level: 5, points: 90 },
          { level: 6, points: 105 },
          { level: 7, points: 120 },
          { level: 8, points: 135 },
          { level: 9, points: 150 },
          { level: 10, points: 165 },
          { level: 11, points: 180 },
        ],
      },
      {
        id: 'non_rival_kills',
        label: 'Non-Rival Units Killed',
        type: 'tiered',
        tiers: [
          { level: 1, points: 6 },
          { level: 2, points: 9 },
          { level: 3, points: 12 },
          { level: 4, points: 15 },
          { level: 5, points: 18 },
          { level: 6, points: 21 },
          { level: 7, points: 24 },
          { level: 8, points: 27 },
          { level: 9, points: 30 },
          { level: 10, points: 33 },
          { level: 11, points: 36 },
        ],
      },
      {
        id: 'units_lost',
        label: 'Units Lost',
        type: 'tiered',
        tiers: [
          { level: 1, points: 5 },
          { level: 2, points: 7.5 },
          { level: 3, points: 10 },
          { level: 4, points: 12.5 },
          { level: 5, points: 15 },
          { level: 6, points: 17.5 },
          { level: 7, points: 20 },
          { level: 8, points: 22.5 },
          { level: 9, points: 25 },
          { level: 10, points: 27.5 },
          { level: 11, points: 30 },
        ],
      },
    ],
  },
]

// Returns which day index (1-6) today is, or null if Sunday
export function getTodayDayId() {
  const dow = new Date().getDay() // 0=Sun, 1=Mon, ..., 6=Sat
  if (dow === 0) return null
  return dow // Mon=1 … Sat=6
}
