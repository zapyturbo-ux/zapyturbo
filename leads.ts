import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { createLead, getLeads, getLeadById, trackEvent } from "../db";

export const leadsRouter = router({
  /**
   * Criar um novo lead (público)
   */
  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(2),
        email: z.string().email(),
        whatsapp: z.string().optional(),
        company: z.string().optional(),
        plan: z.enum(["starter", "turbo", "pro"]).optional(),
        message: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        await createLead({
          name: input.name,
          email: input.email,
          whatsapp: input.whatsapp,
          company: input.company,
          plan: input.plan,
          message: input.message,
          source: "landing_page",
          status: "novo",
        });

        // Track event
        await trackEvent({
          event: "lead_created",
          data: JSON.stringify({ email: input.email, plan: input.plan }),
          source: "landing_page",
        });

        return { success: true, message: "Lead criado com sucesso!" };
      } catch (error) {
        console.error("Erro ao criar lead:", error);
        throw new Error("Falha ao criar lead");
      }
    }),

  /**
   * Listar todos os leads (admin only)
   */
  list: publicProcedure.query(async () => {
    try {
      const allLeads = await getLeads();
      return allLeads;
    } catch (error) {
      console.error("Erro ao listar leads:", error);
      throw new Error("Falha ao listar leads");
    }
  }),

  /**
   * Obter lead por ID
   */
  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      try {
        const lead = await getLeadById(input.id);
        return lead;
      } catch (error) {
        console.error("Erro ao obter lead:", error);
        throw new Error("Falha ao obter lead");
      }
    }),
});
