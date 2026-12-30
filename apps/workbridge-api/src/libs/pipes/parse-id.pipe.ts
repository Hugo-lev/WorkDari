import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { isValidObjectId } from "mongoose";

// Noto'g'ri id kelsa, bazaga bormasdan xato qaytaradi
@Injectable()
export class ParseIdPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    if (!isValidObjectId(value)) throw new BadRequestException("Id noto'g'ri");
    return value;
  }
}
