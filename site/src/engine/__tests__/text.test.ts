import { listOf } from "../text";

describe("listOf", () => {
  it("joins names the way a person would say them", () => {
    expect(listOf([])).toBe("");
    expect(listOf(["Gmail"])).toBe("Gmail");
    expect(listOf(["Gmail", "Notion"])).toBe("Gmail and Notion");
    expect(listOf(["Gmail", "Google Drive", "Notion"])).toBe("Gmail, Google Drive and Notion");
  });
});
