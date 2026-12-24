// Types for the generated cell-sim.js. Keep in step with tools/cell-sim/embed.ts.
export type Link = "conveyors" | "scara" | "six" | "cobot" | "gantry";
export interface Choice { link: Link; grippers: 1 | 2; stoppages: boolean }
export interface Share { name: string; working: number; waiting: number; stopped: number }
export interface Result {
  perHour: number;
  within: number;
  shares: Share[];
  gains: { name: string; adds: number }[];
}
export interface Player {
  show(c: Choice): void;
  play(on: boolean): void;
  rate(x: number): void;
  dispose(): void;
}
export function measure(c: Choice): Promise<Result>;
/** Shows `first`. Each heavy step of starting up waits for `quiet`. */
export function createPlayer(host: HTMLElement, first: Choice, onTick: (seconds: number, boards: number) => void, quiet: () => Promise<void>): Promise<Player>;
