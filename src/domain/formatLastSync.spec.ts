import { describe, expect, it } from "vitest"
import { formatLastSync } from "./formatLastSync"

const now = new Date("2026-10-21T12:00:00.000Z")

describe("formatLastSync", () => {
  it("formats the relative ranges", () => {
    expect(formatLastSync("2026-10-21T11:59:30.000Z", now)).toBe("à l'instant")
    expect(formatLastSync("2026-10-21T11:59:00.000Z", now)).toBe("il y a 1 min")
    expect(formatLastSync("2026-10-21T11:58:00.000Z", now)).toBe("il y a 2 min")
    expect(formatLastSync("2026-10-21T11:00:00.000Z", now)).toBe("il y a 1 h")
    expect(formatLastSync("2026-10-21T10:00:00.000Z", now)).toBe("il y a 2 h")
    expect(formatLastSync("2026-10-20T12:00:00.000Z", now)).toBe("il y a 1 jour")
    expect(formatLastSync("2026-10-19T12:00:00.000Z", now)).toBe("il y a 2 jours")
  })

  it("uses the French locale after seven days and preserves invalid input", () => {
    const older = new Date("2026-10-01T15:30:00.000Z")
    expect(formatLastSync(older.toISOString(), now)).toBe(older.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }))
    expect(formatLastSync("not-a-date", now)).toBe("not-a-date")
  })
})
