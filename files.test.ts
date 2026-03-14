import { describe, expect, it, vi, beforeEach } from "vitest";
import { filesRouter } from "./files";

// Mock database and storage functions
vi.mock("../db", () => ({
  createFile: vi.fn(),
  getFilesByUserId: vi.fn(),
  deleteFile: vi.fn(),
}));

vi.mock("../storage", () => ({
  storagePut: vi.fn(),
}));

import * as db from "../db";
import * as storage from "../storage";

describe("filesRouter", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const mockContext = {
    user: { id: 1, name: "Test User" },
  };

  describe("upload", () => {
    it("should upload a file successfully", async () => {
      const mockStoragePut = vi.mocked(storage.storagePut);
      const mockCreateFile = vi.mocked(db.createFile);

      mockStoragePut.mockResolvedValueOnce({
        url: "https://cdn.example.com/file.pdf",
        fileKey: "users/1/files/1234-document.pdf",
      } as any);

      mockCreateFile.mockResolvedValueOnce({} as any);

      const caller = filesRouter.createCaller(mockContext as any);

      const base64Data = Buffer.from("test file content").toString("base64");

      const result = await caller.upload({
        filename: "document.pdf",
        mimeType: "application/pdf",
        data: base64Data,
      });

      expect(result.success).toBe(true);
      expect(result.url).toBe("https://cdn.example.com/file.pdf");
      expect(mockStoragePut).toHaveBeenCalled();
      expect(mockCreateFile).toHaveBeenCalled();
    });

    it("should handle upload errors", async () => {
      const mockStoragePut = vi.mocked(storage.storagePut);
      mockStoragePut.mockRejectedValueOnce(new Error("S3 error"));

      const caller = filesRouter.createCaller(mockContext as any);

      await expect(
        caller.upload({
          filename: "document.pdf",
          mimeType: "application/pdf",
          data: "base64data",
        })
      ).rejects.toThrow("Falha ao fazer upload do arquivo");
    });
  });

  describe("list", () => {
    it("should list user files", async () => {
      const mockFiles = [
        { id: 1, filename: "doc1.pdf", url: "https://cdn.example.com/doc1.pdf" },
        { id: 2, filename: "doc2.pdf", url: "https://cdn.example.com/doc2.pdf" },
      ];

      const mockGetFilesByUserId = vi.mocked(db.getFilesByUserId);
      mockGetFilesByUserId.mockResolvedValueOnce(mockFiles as any);

      const caller = filesRouter.createCaller(mockContext as any);
      const result = await caller.list();

      expect(result).toEqual(mockFiles);
      expect(mockGetFilesByUserId).toHaveBeenCalledWith(1);
    });

    it("should handle errors when listing files", async () => {
      const mockGetFilesByUserId = vi.mocked(db.getFilesByUserId);
      mockGetFilesByUserId.mockRejectedValueOnce(new Error("Database error"));

      const caller = filesRouter.createCaller(mockContext as any);

      await expect(caller.list()).rejects.toThrow("Falha ao listar arquivos");
    });
  });

  describe("delete", () => {
    it("should delete a file", async () => {
      const mockDeleteFile = vi.mocked(db.deleteFile);
      mockDeleteFile.mockResolvedValueOnce({} as any);

      const caller = filesRouter.createCaller(mockContext as any);
      const result = await caller.delete({ id: 1 });

      expect(result.success).toBe(true);
      expect(mockDeleteFile).toHaveBeenCalledWith(1);
    });

    it("should handle delete errors", async () => {
      const mockDeleteFile = vi.mocked(db.deleteFile);
      mockDeleteFile.mockRejectedValueOnce(new Error("Database error"));

      const caller = filesRouter.createCaller(mockContext as any);

      await expect(caller.delete({ id: 1 })).rejects.toThrow("Falha ao deletar arquivo");
    });
  });
});
