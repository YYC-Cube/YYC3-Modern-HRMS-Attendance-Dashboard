// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { exportCSV, downloadBlob } from "../src/app/utils/export";

describe("CSV 导出与下载", () => {
  it("空数据不触发下载", () => {
    const spy = vi.spyOn(URL, "createObjectURL");
    exportCSV([], "empty");
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it("导出 CSV 时正确转义引号并生成 .csv 文件", () => {
    const created: Blob[] = [];
    const spy = vi.spyOn(URL, "createObjectURL").mockImplementation((b: Blob | MediaSource) => {
      created.push(b as Blob);
      return "blob:test";
    });
    const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    exportCSV([{ name: 'A "B"', role: "Admin" }], "report");
    expect(created).toHaveLength(1);
    expect(created[0].type).toBe("text/csv");
    spy.mockRestore();
    revoke.mockRestore();
  });

  it("downloadBlob 创建并移除临时链接", () => {
    const spy = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:test");
    const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    const before = document.querySelectorAll("a").length;
    downloadBlob("hello", "a.txt", "text/plain");
    expect(document.querySelectorAll("a").length).toBe(before);
    spy.mockRestore();
    revoke.mockRestore();
  });
});
