import { describe, expect, it } from "vitest";
import { measure } from "@/lib/cell-sim/cell-sim";

// The page quotes these two results in its copy, so they have to stay true.
describe("cell simulator", () => {
  it("makes about 365 boards an hour on conveyors and 540 with a two-gripper SCARA", async () => {
    const line = await measure({ link: "conveyors", grippers: 1, stoppages: true });
    const robot = await measure({ link: "scara", grippers: 2, stoppages: true });
    expect(line.perHour).toBeGreaterThan(361);
    expect(line.perHour).toBeLessThan(369);
    expect(robot.perHour).toBeGreaterThan(535);
    expect(robot.perHour).toBeLessThan(545);
    expect(line.within / line.perHour).toBeLessThan(0.012);
    expect(line.shares).toHaveLength(2);
    expect(robot.shares).toHaveLength(3);
  }, 30_000);

  it("makes more without breakdowns, and gives the same answer twice", async () => {
    const on = await measure({ link: "six", grippers: 1, stoppages: true });
    const off = await measure({ link: "six", grippers: 1, stoppages: false });
    const again = await measure({ link: "six", grippers: 1, stoppages: true });
    expect(off.perHour).toBeGreaterThan(on.perHour);
    expect(again.perHour).toBe(on.perHour);
    expect(off.shares.every((s) => s.stopped === 0)).toBe(true);
  }, 30_000);
});
