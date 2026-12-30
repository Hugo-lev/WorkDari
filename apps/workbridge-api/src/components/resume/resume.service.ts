import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Resume, ResumeInput } from "../../libs/dto/resume/resume";
import { ApplicationStatus } from "../../libs/enums/application.enum";
import { MemberType } from "../../libs/enums/member.enum";

@Injectable()
export class ResumeService {
  constructor(
    @InjectModel("Resume") private readonly resumeModel: Model<any>,
    @InjectModel("Application") private readonly applicationModel: Model<any>,
  ) {}

  // upsert: bo'lsa yangilaydi, bo'lmasa yaratadi
  public saveResume(memberId: string, input: ResumeInput): Promise<Resume> {
    return this.resumeModel
      .findOneAndUpdate({ memberId }, input, { new: true, upsert: true })
      .lean<Resume>() as any;
  }

  public async getMyResume(memberId: string): Promise<Resume> {
    const result = await this.resumeModel.findOne({ memberId }).lean<Resume>();
    if (!result) throw new NotFoundException("Avval rezyume yarating");
    return result;
  }

  public async setResumeFile(
    memberId: string,
    resumeFile: string,
  ): Promise<Resume> {
    const result = await this.resumeModel
      .findOneAndUpdate({ memberId }, { resumeFile }, { new: true })
      .lean<Resume>();
    if (!result) throw new NotFoundException("Avval rezyume yarating");
    return result;
  }

  // Faylni egasi, admin yoki ariza kelgan ish beruvchi oladi
  public async getFileName(resumeId: string, viewer: any): Promise<string> {
    const resume: any = await this.resumeModel.findById(resumeId).lean();
    if (!resume?.resumeFile) throw new NotFoundException("Fayl topilmadi");
    const allowed =
      String(resume.memberId) === viewer._id ||
      viewer.memberType === MemberType.ADMIN ||
      !!(await this.applicationModel.exists({
        resumeId,
        employerId: viewer._id,
        applicationStatus: { $ne: ApplicationStatus.WITHDRAWN },
      }));
    if (!allowed) throw new ForbiddenException("Sizda ruxsat yo'q");
    return resume.resumeFile;
  }
}
