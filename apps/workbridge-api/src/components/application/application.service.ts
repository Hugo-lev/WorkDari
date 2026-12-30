import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import {
  Application,
  Applications,
  ApplyInput,
} from "../../libs/dto/application/application";
import { PageInput } from "../../libs/dto/common/common";
import { Resume } from "../../libs/dto/resume/resume";
import { ApplicationStatus as S } from "../../libs/enums/application.enum";
import { JobStatus } from "../../libs/enums/job.enum";

// Ish beruvchi uchun ruxsat etilgan o'tishlar: yangi holat <- qaysi holatlardan
const ALLOWED_FROM: Partial<Record<S, S[]>> = {
  [S.REVIEWING]: [S.PENDING],
  [S.INTERVIEW]: [S.REVIEWING],
  [S.ACCEPTED]: [S.INTERVIEW],
  [S.REJECTED]: [S.PENDING, S.REVIEWING, S.INTERVIEW],
};

@Injectable()
export class ApplicationService {
  constructor(
    @InjectModel("Application") private readonly applicationModel: Model<any>,
    @InjectModel("Job") private readonly jobModel: Model<any>,
    @InjectModel("Resume") private readonly resumeModel: Model<any>,
  ) {}

  public async apply(
    memberId: string,
    input: ApplyInput,
  ): Promise<Application> {
    // Yopilgan yoki muddati o'tgan e'longa ariza berib bo'lmaydi
    const job: any = await this.jobModel
      .findOne({
        _id: input.jobId,
        jobStatus: JobStatus.OPEN,
        deadline: { $gt: new Date() },
      })
      .lean();
    if (!job) throw new BadRequestException("E'lon yopilgan yoki topilmadi");

    const resume: any = await this.resumeModel.findOne({ memberId }).lean();
    if (!resume) throw new BadRequestException("Avval rezyume yarating");

    try {
      const result = await this.applicationModel.create({
        ...input,
        memberId,
        employerId: job.memberId,
        resumeId: resume._id,
      });
      await this.jobModel.updateOne(
        { _id: job._id },
        { $inc: { jobApplications: 1 } },
      );
      return result.toObject() as any;
    } catch (err: any) {
      if (err.code === 11000)
        throw new BadRequestException("Siz bu ishga ariza bergansiz");
      throw err;
    }
  }

  public async withdraw(
    memberId: string,
    applicationId: string,
  ): Promise<Application> {
    const result = await this.applicationModel
      .findOneAndUpdate(
        {
          _id: applicationId,
          memberId,
          applicationStatus: { $in: [S.PENDING, S.REVIEWING, S.INTERVIEW] },
        },
        { applicationStatus: S.WITHDRAWN },
        { new: true },
      )
      .lean<Application>();
    if (!result) throw new BadRequestException("Arizani bekor qilib bo'lmaydi");
    return result;
  }

  public async updateStatus(
    employerId: string,
    applicationId: string,
    status: S,
  ): Promise<Application> {
    const from = ALLOWED_FROM[status];
    if (!from) throw new BadRequestException("Bu holatni qo'yib bo'lmaydi");

    // Shartlar bitta so'rovda: egalik + joriy holat (parallel so'rovlarda ham xavfsiz)
    const result = await this.applicationModel
      .findOneAndUpdate(
        { _id: applicationId, employerId, applicationStatus: { $in: from } },
        { applicationStatus: status },
        { new: true },
      )
      .lean<Application>();
    if (!result)
      throw new BadRequestException("Holatni bunday o'zgartirib bo'lmaydi");
    return result;
  }

  public getMyApplications(
    memberId: string,
    input: PageInput,
  ): Promise<Applications> {
    return this.paginate({ memberId }, input);
  }

  public getJobApplications(
    employerId: string,
    jobId: string,
    input: PageInput,
  ): Promise<Applications> {
    // employerId sharti: boshqa kompaniya arizalari ko'rinmaydi
    return this.paginate(
      { employerId, jobId, applicationStatus: { $ne: S.WITHDRAWN } },
      input,
    );
  }

  public async getApplicantResume(
    employerId: string,
    applicationId: string,
  ): Promise<Resume> {
    const application: any = await this.applicationModel
      .findOne({
        _id: applicationId,
        employerId,
        applicationStatus: { $ne: S.WITHDRAWN },
      })
      .lean();
    if (!application) throw new NotFoundException("Ariza topilmadi");
    const resume = await this.resumeModel
      .findById(application.resumeId)
      .lean<Resume>();
    if (!resume) throw new NotFoundException("Rezyume topilmadi");
    return resume;
  }

  private async paginate(
    match: Record<string, any>,
    { page, limit }: PageInput,
  ): Promise<Applications> {
    const [list, total] = await Promise.all([
      this.applicationModel
        .find(match)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean<Application[]>(),
      this.applicationModel.countDocuments(match),
    ]);
    return { list, total };
  }
}
