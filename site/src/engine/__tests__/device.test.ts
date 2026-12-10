import { detectDevice, detectOs } from "../device";

const WIN = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const ANDROID = "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36";

describe("detectDevice", () => {
  it("tells a phone from a computer", () => {
    expect(detectDevice(WIN)).toBe("computer");
    expect(detectDevice(MAC)).toBe("computer");
    expect(detectDevice(IPHONE)).toBe("phone");
    expect(detectDevice(ANDROID)).toBe("phone");
  });
});

describe("detectOs", () => {
  it("reads Mac or Windows on a computer", () => {
    expect(detectOs(MAC)).toBe("mac");
    expect(detectOs(WIN)).toBe("windows");
  });

  it("does not guess on a phone: an iPhone says nothing about the person's computer", () => {
    expect(detectOs(IPHONE)).toBeNull();
    expect(detectOs(ANDROID)).toBeNull();
  });
});
