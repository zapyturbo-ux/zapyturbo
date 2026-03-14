import { describe, expect, it, vi, beforeEach } from "vitest";
import { leadsRouter } from "./leads";

// Mock database functions
vi.mock("../db", () => ({
  createLead: vi.fn(),
  getLeads: vi.fn(),
  getLeadById: vi.fn(),
  trackEvent: vi.fn(),
}));

import * as db from "../db";

describe("leadsRouter", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("create", () => {
    it("should create a lead with valid data", async () => {
      const mockCreateLead = vi.mocked(db.createLead);
      const mockTrackEvent = vi.mocked(db.trackEvent);

      mockCreateLead.mockResolvedValueOnce({} as any);
      mockTrackEvent.mockResolvedValueOnce(undefined);

      const caller = leadsRouter.createCaller({} as any);

      const result = await caller.create({
        name: "João Silva",
        email: "joao@example.com",
        whatsapp: "(11) 99999-9999",
        company: "Acme Corp",
        plan: "turbo",
        message: "Interessado em automação",
      });

      expect(result).toEqual({ success: true, message: "Lead criado com sucesso!" });
      expect(mockCreateLead).toHaveBeenCalledWith({
        name: "João Silva",
        email: "joao@example.com",
        whatsapp: "(11) 99999-9999",
        company: "Acme Corp",
        plan: "turbo",
        message: "Interessado em automação",
        source: "landing_page",
        status: "novo",
      });
      expect(mockTrackEvent).toHaveBeenCalled();
    });

    it("should handle errors gracefully", async () => {
      const mockCreateLead = vi.mocked(db.createLead);
      mockCreateLead.mockRejectedValueOnce(new Error("Database error"));

      const caller = leadsRouter.createCaller({} as any);

      await expect(
        caller.create({
          name: "João Silva",
          email: "joao@example.com",
        })
      ).rejects.toThrow("Falha ao criar lead");
    });
  });

  describe("list", () => {
    it("should return all leads", async () => {
      const mockLeads = [
        { id: 1, name: "Lead 1", email: "lead1@example.com", status: "novo" },
        { id: 2, name: "Lead 2", email: "lead2@example.com", status: "contatado" },
      ];

      const mockGetLeads = vi.mocked(db.getLeads);
      mockGetLeads.mockResolvedValueOnce(mockLeads as any);

      const caller = leadsRouter.createCaller({} as any);
      const result = await caller.list();

      expect(result).toEqual(mockLeads);
      expect(mockGetLeads).toHaveBeenCalled();
    });

    it("should handle errors when listing leads", async () => {
      const mockGetLeads = vi.mocked(db.getLeads);
      mockGetLeads.mockRejectedValueOnce(new Error("Database error"));

      const caller = leadsRouter.createCaller({} as any);

      await expect(caller.list()).rejects.toThrow("Falha ao listar leads");
    });
  });

  describe("getById", () => {
    it("should return a lead by ID", async () => {
      const mockLead = { id: 1, name: "João Silva", email: "joao@example.com", status: "novo" };

      const mockGetLeadById = vi.mocked(db.getLeadById);
      mockGetLeadById.mockResolvedValueOnce(mockLead as any);

      const caller = leadsRouter.createCaller({} as any);
      const result = await caller.getById({ id: 1 });

      expect(result).toEqual(mockLead);
      expect(mockGetLeadById).toHaveBeenCalledWith(1);
    });

    it("should return null if lead not found", async () => {
      const mockGetLeadById = vi.mocked(db.getLeadById);
      mockGetLeadById.mockResolvedValueOnce(null);

      const caller = leadsRouter.createCaller({} as any);
      const result = await caller.getById({ id: 999 });

      expect(result).toBeNull();
    });
  });
});
