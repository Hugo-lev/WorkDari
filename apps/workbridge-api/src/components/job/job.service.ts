import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Job, JobInput, Jobs, JobSearch } from "../../libs/dto/job/job";
import { CompanyStatus } from "../../libs/enums/company.enum";
import { JobStatus } from "../../libs/enums/job.enum";
import { TargetGroup } from "../../libs/enums/group.enum";
import { CompanyService } from "../company/company.service";
import { LikeService } from "../like/like.service";
import { ViewService } from "../view/view.service";

@Injectable()
export class JobService {
  constructor(
    @InjectModel("Job") private readonly jobModel: Model<any>,
    private readonly companyService: CompanyService,
    private readonly likeService: LikeService,
    private readonly viewService: ViewService,
  ) {}

  public async createJob(memberId: string, input: JobInput): Promise<Job> {
    const company = await this.companyService.getMyCompany(memberId);
    // Qoida: faqat tasdiqlangan kompaniya e'lon joylaydi
    if (company.companyStatus !== CompanyStatus.APPROVED)
      throw new ForbiddenException("Kompaniya tasdiqlanmagan");
    if (input.salaryMin > input.salaryMax)
      throw new BadRequestException("Maosh oralig'i noto'g'ri");

    const result = await this.jobModel.create({
      ...input,
      memberId,
      companyId: company._id,
    });
    return result.toObject() as any;
  }

  public async closeJob(memberId: string, jobId: string): Promise<Job> {
    // memberId sharti: faqat o'z e'lonini yopa oladi
    const result = await this.jobModel
      .findOneAndUpdate(
        { _id: jobId, memberId },
        { jobStatus: JobStatus.CLOSED },
        { new: true },
      )
      .lean<Job>();
    if (!result) throw new NotFoundException("E'lon topilmadi");
    return result;
  }

  public async getJob(jobId: string): Promise<Job> {
    const result = await this.jobModel.findById(jobId).lean<Job>();
    if (!result) throw new NotFoundException("E'lon topilmadi");
    return result;
  }

  // Login qilgan odam ochsa, ko'rish soni bir marta oshadi
  public async viewJob(memberId: string, jobId: string): Promise<Job> {
    const job = await this.getJob(jobId);
    if (await this.viewService.record(memberId, jobId, TargetGroup.JOB)) {
      await this.jobModel.updateOne({ _id: jobId }, { $inc: { jobViews: 1 } });
      job.jobViews += 1;
    }
    return job;
  }

  public async likeJob(memberId: string, jobId: string): Promise<Job> {
    await this.getJob(jobId); // e'lon borligini tekshiradi
    const diff = await this.likeService.toggle(
      memberId,
      jobId,
      TargetGroup.JOB,
    );
    const result = await this.jobModel
      .findByIdAndUpdate(jobId, { $inc: { jobLikes: diff } }, { new: true })
      .lean<Job>();
    return result as Job;
  }

  public async getJobs(input: JobSearch): Promise<Jobs> {
    const match: Record<string, any> = {
      jobStatus: JobStatus.OPEN,
      deadline: { $gt: new Date() },
    };
    if (input.location) match.jobLocation = input.location;
    if (input.industry) match.jobIndustry = input.industry;
    if (input.jobType) match.jobType = input.jobType;
    if (input.minSalary !== undefined && input.minSalary !== null)
      match.salaryMax = { $gte: input.minSalary };
    if (input.visaType) match.visaTypes = input.visaType;
    if (input.myTopikLevel !== undefined && input.myTopikLevel !== null)
      match.topikLevel = { $lte: input.myTopikLevel };
    if (input.text) {
      // Maxsus belgilarni zararsizlantiramiz (regex hujumidan himoya)
      const safe = input.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(safe, "i");
      match.$or = [{ "jobTitle.en": regex }, { "jobTitle.ko": regex }];
    }

    const [list, total] = await Promise.all([
      this.jobModel
        .find(match)
        .sort({ jobRank: -1, createdAt: -1 })
        .skip((input.page - 1) * input.limit)
        .limit(input.limit)
        .lean<Job[]>(),
      this.jobModel.countDocuments(match),
    ]);
    return { list, total };
  }
}
