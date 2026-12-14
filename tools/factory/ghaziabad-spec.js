// INTERNAL SKETCH, ASSUMED INPUTS (AGENTS.md "typical" figures): not Lith-On production data.
// Verified: the Ghaziabad plant's 250 MWh a year (LITHON_DATA_VAULT.md). Everything else is a
// typical assumption to replace with real stations and cycle times:
// - 300 working days a year, 2 shifts of 8 h  ->  about 833 kWh a day.
// - 314 Ah LFP cells (about 1.0 kWh each), 52 cells to a module (about 52 kWh)  ->  16 modules a day.
// - 5 modules to a 261 kWh cabinet (C&I Series size)  ->  about 3.2 cabinets a day.
// One token = one module. Cell-level steps are counted per module set of 52 cells.
FactorySkill.define({
  id: 'ghaziabad-line',
  prompt: "Lith-On's Ghaziabad line: 250 MWh a year of LFP modules and cabinets (assumed cycle times)",
  title: 'Ghaziabad BESS assembly (assumed cycle times, for internal review)',
  product: { name: 'module', unit: 'modules', perToken: 1 },
  demand: { perDay: 16 },
  calendar: { shifts: 2, hoursPerShift: 8, startHour: 6 },
  sizing: { targetUtil: 0.85 },
  release: 'capacity',
  seed: 7,
  stations: [
    { id: 'ocv', name: 'Cell incoming OCV / IR sort', machine: 'tester', ct: 52 * 9, cv: 0.05, buffer: 6, yield: 0.995, mtbf: 20 * 3600, mttr: 20 * 60, input: 'cells', stage: 'cells', note: 'assumed: 52 cells at about 9 s each (OCV, IR, grading)' },
    { id: 'stack', name: 'Cell stacking + strapping', machine: 'robot', ct: 1200, cv: 0.08, buffer: 4, mtbf: 8 * 3600, mttr: 15 * 60, stage: 'stack', note: 'assumed: semi-automatic stacking of 52 cells, about 20 min' },
    { id: 'weld', name: 'Busbar laser welding', machine: 'laser', ct: 900, cv: 0.05, buffer: 4, mtbf: 10 * 3600, mttr: 20 * 60, stage: 'welded', note: 'assumed: about 104 welds plus handling, 15 min' },
    { id: 'bms', name: 'BMU + harness fitting', machine: 'bench', ct: 1500, cv: 0.15, buffer: 4, stage: 'module', note: 'assumed: manual, 25 min' },
    { id: 'eol', name: 'Module end-of-line test', machine: 'tester', ct: 1800, cv: 0.05, buffer: 4, yield: 0.98, mtbf: 30 * 3600, mttr: 30 * 60, stage: 'module', note: 'assumed: insulation, hipot and DCIR, 30 min' },
    { id: 'integ', name: 'Cabinet integration', machine: 'bay', ct: 5 * 3600, cv: 0.12, batch: 5, buffer: 10, stage: 'cabinet', note: 'assumed: 5 modules into a 261 kWh cabinet with PCS and wiring, 5 h' },
    { id: 'test', name: 'Cabinet commissioning test', machine: 'formation', ct: 6 * 3600, cv: 0.04, batch: 5, buffer: 10, yield: 0.99, mtbf: 60 * 3600, mttr: 2 * 3600, stage: 'cabinet', note: 'assumed: partial charge-discharge and protection checks, 6 h' },
    { id: 'pack', name: 'Crating + dispatch', machine: 'packer', ct: 1800, cv: 0.1, batch: 5, buffer: 10, stage: 'crate', note: 'assumed: 30 min per cabinet' },
  ],
  stages: {
    cells: { shape: 'cell', color: '#0b3388' },
    stack: { shape: 'module', color: '#8c9fc6' },
    welded: { shape: 'module', color: '#4f6694' },
    module: { shape: 'module', color: '#0b3388' },
    cabinet: { shape: 'pack', color: '#e9eff9' },
    crate: { shape: 'crate', color: '#8d6b4a' },
  },
})
