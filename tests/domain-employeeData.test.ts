import { describe, expect, it } from "vitest";
import * as data from "../src/app/data/employeeData";

describe("员工演示数据完整性", () => {
  it("导出非空数据集", () => {
    const arrays = Object.values(data).filter((v) => Array.isArray(v));
    expect(arrays.length).toBeGreaterThan(0);
    for (const arr of arrays) expect(arr.length).toBeGreaterThan(0);
  });
});
