import { BadRequestException } from "@nestjs/common";
import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import { FileUpload } from "graphql-upload";
import { join } from "path";

// Rezyume shaxsiy hujjat: ochiq (static) papkaga emas, private papkaga saqlanadi
export const RESUME_DIR = join(process.cwd(), "private", "resumes");

export async function savePdf(file: Promise<FileUpload>): Promise<string> {
  const { createReadStream } = await file;
  const chunks: Buffer[] = [];
  for await (const chunk of createReadStream()) chunks.push(chunk as Buffer);
  const data = Buffer.concat(chunks);

  // Fayl haqiqatan PDF ekanini ichidan tekshiramiz (nomiga ishonmaymiz)
  if (data.subarray(0, 5).toString() !== "%PDF-")
    throw new BadRequestException("Faqat PDF yuklang");

  const name = `${randomUUID()}.pdf`; // foydalanuvchi bergan nom ishlatilmaydi
  await mkdir(RESUME_DIR, { recursive: true });
  await writeFile(join(RESUME_DIR, name), data);
  return name;
}
