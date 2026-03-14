import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { createFile, getFilesByUserId, deleteFile } from "../db";
import { storagePut } from "../storage";

export const filesRouter = router({
  /**
   * Upload de arquivo para S3
   */
  upload: protectedProcedure
    .input(
      z.object({
        filename: z.string(),
        mimeType: z.string(),
        data: z.string(), // base64 encoded
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const buffer = Buffer.from(input.data, "base64");
        const fileKey = `users/${ctx.user.id}/files/${Date.now()}-${input.filename}`;

        // Upload to S3
        const { url } = await storagePut(fileKey, buffer, input.mimeType);

        // Save metadata to database
        await createFile({
          userId: ctx.user.id,
          filename: input.filename,
          fileKey,
          url,
          mimeType: input.mimeType,
          size: buffer.length,
        });

        return { success: true, url, fileKey };
      } catch (error) {
        console.error("Erro ao fazer upload:", error);
        throw new Error("Falha ao fazer upload do arquivo");
      }
    }),

  /**
   * Listar arquivos do usuário
   */
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const userFiles = await getFilesByUserId(ctx.user.id);
      return userFiles;
    } catch (error) {
      console.error("Erro ao listar arquivos:", error);
      throw new Error("Falha ao listar arquivos");
    }
  }),

  /**
   * Deletar arquivo
   */
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      try {
        await deleteFile(input.id);
        return { success: true };
      } catch (error) {
        console.error("Erro ao deletar arquivo:", error);
        throw new Error("Falha ao deletar arquivo");
      }
    }),
});
