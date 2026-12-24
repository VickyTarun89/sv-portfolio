import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { readFileSync } from "node:fs";
import { STOPS, WHATSAPP } from "@/data/portfolio";
import { aim } from "@/components/site/factory/camera";
import { Kit, drawLine } from "@/components/site/factory/kit";

describe("the WhatsApp link", () => {
  it("uses the number the page gives to search engines", () => {
    const listed = [...readFileSync("index.html", "utf8").matchAll(/"telephone": "([^"]+)"/g)].map((m) => m[1].replace(/\D/g, ""));
    expect(listed.length).toBeGreaterThan(0);
    listed.forEach((n) => expect(new URL(WHATSAPP).pathname).toBe(`/${n}`));
  });
});

describe("the live factory line", () => {
  const line = drawLine(new Kit());

  it("is what the Plan stop says it is", () => {
    const metres = Math.round(line[line.length - 1].x1);
    expect(STOPS[0].proof).toContain(`${line.length} machines, ${metres} m`);
  });

  it.each([["desktop", 1920, 996], ["tablet", 820, 1096], ["phone", 390, 760]])("is flown past without a jump on a %s", (_, w, h) => {
    const cam = new THREE.PerspectiveCamera();
    const at = Array.from({ length: 401 }, (_unused, i) => { aim(cam, i / 400, w, h, 0); return cam.position.clone(); });
    const steps = at.slice(1).map((p, i) => p.distanceTo(at[i]));
    // speed changes gently from one step to the next, and the camera stays clear of the machines
    steps.slice(1).forEach((s, i) => expect(Math.abs(s - steps[i])).toBeLessThan(0.004));
    at.filter((p) => p.x > 0 && p.x < 15.2).forEach((p) => expect(p.z).toBeGreaterThan(1.6));
  });
});
