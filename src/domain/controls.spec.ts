import { describe, expect, it } from "vitest"
import { isMode, isSpeed, modeLabel, speedLabel } from "./controls"

describe("controls", () => {
  it("labels the supported modes and speeds", () => {
    expect(modeLabel("1")).toBe("Climatisation")
    expect(modeLabel("2")).toBe("Chauffage")
    expect(speedLabel("1")).toBe("Lente")
    expect(speedLabel("2")).toBe("Moyenne")
    expect(speedLabel("3")).toBe("Rapide")
    expect(speedLabel("4")).toBe("Auto")
    expect(speedLabel("9")).toBeNull()
  })

  it("recognizes only the supported values", () => {
    expect(isMode("1")).toBe(true)
    expect(isMode("3")).toBe(false)
    expect(isSpeed("4")).toBe(true)
    expect(isSpeed(null)).toBe(false)
  })
})
