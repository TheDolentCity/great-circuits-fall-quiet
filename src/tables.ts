import type { DiceTableRow } from "@/components/rpg/DiceTable.svelte";

export const journeys_events: Array<DiceTableRow> = [
  {
    results: [1, 2],
    description: "Character",
    link: "/rules/journeys/events#character",
  },
  {
    results: [3, 4],
    description: "Region",
    link: "/rules/journeys/events#region",
  },
  {
    results: [5, 6],
    description: "Wilderness",
    link: "/rules/journeys/events#wilderness",
  },
  {
    results: [7, 8],
    description: "Weather",
    link: "/rules/journeys/events#weather",
  },
  {
    results: [9, 10],
    description: "Creature",
    link: "/rules/journeys/events#creature",
  },
  {
    results: [11, 12],
    description: "Violence",
    link: "/rules/journeys/events#violence",
  },
  {
    results: [13, 14],
    description: "Incursion",
    link: "/rules/journeys/incursions",
  },
  {
    results: [15, 16, 17, 18, 19, 20],
    description: "Incursion + Violence",
    link: "/rules/journeys/incursions",
  },
];

export const journeys_events_character: Array<DiceTableRow> = [
  { results: [1], description: "TODO" },
  { results: [2], description: "TODO" },
  { results: [3], description: "TODO" },
  { results: [4], description: "TODO" },
  { results: [5], description: "TODO" },
  { results: [6], description: "TODO" },
];

export const journeys_events_region: Array<DiceTableRow> = [
  { results: [1], description: "TODO" },
  { results: [2], description: "TODO" },
  { results: [3], description: "TODO" },
  { results: [4], description: "TODO" },
  { results: [5], description: "TODO" },
  { results: [6], description: "TODO" },
];

export const journeys_events_wilderness: Array<DiceTableRow> = [
  { results: [1], description: "TODO" },
  { results: [2], description: "TODO" },
  { results: [3], description: "TODO" },
  { results: [4], description: "TODO" },
  { results: [5], description: "TODO" },
  { results: [6], description: "TODO" },
];

export const journeys_events_weather: Array<DiceTableRow> = [
  { results: [1], description: "TODO" },
  { results: [2], description: "TODO" },
  { results: [3], description: "TODO" },
  { results: [4], description: "TODO" },
  { results: [5], description: "TODO" },
  { results: [6], description: "TODO" },
];

export const journeys_events_creature: Array<DiceTableRow> = [
  { results: [1], description: "TODO" },
  { results: [2], description: "TODO" },
  { results: [3], description: "TODO" },
  { results: [4], description: "TODO" },
  { results: [5], description: "TODO" },
  { results: [6], description: "TODO" },
];

export const journeys_events_violence: Array<DiceTableRow> = [
  { results: [1], description: "TODO" },
  { results: [2], description: "TODO" },
  { results: [3], description: "TODO" },
  { results: [4], description: "TODO" },
  { results: [5], description: "TODO" },
  { results: [6], description: "TODO" },
];

export const violence_clash: Array<DiceTableRow> = [
  {
    results: [1],
    description: "Attacker 1 performs an act of violence.",
  },
  {
    results: [2, 3, 4, 5],
    description: "Attacker 1 and 2 perform a simultaneous act of violence.",
  },
  {
    results: [6],
    description: "Attacker 2 performs an act of violence.",
  },
];

export const violence_engagement: Array<DiceTableRow> = [
  {
    results: [1],
    description: "Grapple: A close distance, for small weapons and fists.",
  },
  {
    results: [2, 3, 4, 5],
    description: "Melee: A normal distance for most melee weapons.",
  },
  {
    results: [6],
    description:
      "Disengaged: A far distance, where most melee weapons cannot reach.",
  },
];

export const violence_target: Array<DiceTableRow> = [
  { results: [1], description: "Arm — Left" },
  { results: [2], description: "Arm — Right" },
  { results: [3], description: "Leg — Left" },
  { results: [4], description: "Leg — Right" },
  { results: [5], description: "Torso" },
  { results: [6], description: "Head" },
];

export const violence_strike_arm: Array<DiceTableRow> = [
  { results: [1], description: "Finger" },
  { results: [2], description: "Thumb" },
  { results: [3], description: "Hand" },
  { results: [4], description: "Wrist" },
  { results: [5], description: "Elbow" },
  { results: [6], description: "Shoulder" },
];

export const violence_strike_leg: Array<DiceTableRow> = [
  { results: [1], description: "Toe" },
  { results: [2], description: "Foot" },
  { results: [3], description: "Ankle" },
  { results: [4], description: "Shin" },
  { results: [5], description: "Thigh" },
  { results: [6], description: "Knee" },
];

export const violence_strike_torso: Array<DiceTableRow> = [
  { results: [1], description: "Clavicle" },
  { results: [2], description: "Abdomen" },
  { results: [3], description: "Groin" },
  { results: [4], description: "Pelvis" },
  { results: [5], description: "Back" },
  { results: [6], description: "Chest" },
];

export const violence_strike_head: Array<DiceTableRow> = [
  { results: [1], description: "Mouth" },
  { results: [2], description: "Nose" },
  { results: [3], description: "Ear" },
  { results: [4], description: "Eye" },
  { results: [5], description: "Neck" },
  { results: [6], description: "Skull" },
];

export const violence_severity: Array<DiceTableRow> = [
  { results: [1, 2, 3], description: "Weakened" },
  { results: [4, 5], description: "Broken" },
  { results: [6], description: "Destroyed" },
];
