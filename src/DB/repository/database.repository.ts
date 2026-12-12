import type {
  CreateOptions,
  HydratedDocument,
  Model,
  MongooseUpdateQueryOptions,
  PopulateOptions,
  ProjectionType,
  QueryFilter,
  QueryOptions,
  UpdateQuery,
} from "mongoose";

export abstract class DatabaseRepository<TDocument> {
  constructor(protected readonly model: Model<TDocument>) {}
  async create({
    data,
    options,
  }: {
    data: Partial<TDocument>[];
    options?: CreateOptions;
  }): Promise<HydratedDocument<TDocument>[] | undefined> {
    return await this.model.create(data as any, options);
  }

  async findOne({
    filter,
    select,
    options,
  }: {
    filter?: QueryFilter<TDocument>;
    select?: ProjectionType<TDocument>;
    options?: QueryOptions<TDocument>;
  }) {
    const doc = this.model.findOne(filter).select(select || "");

    if (options?.populate) {
      doc.populate(options.populate as PopulateOptions[]);
    }

    return await doc.exec();
  }

  async updateOne({
    filter,
    update,
    options,
  }: {
    filter: QueryFilter<TDocument>;
    update: UpdateQuery<TDocument>;
    options?: MongooseUpdateQueryOptions<TDocument>;
  }) {
    return await this.model.updateOne(
      filter,
      {
        ...update,
        $inc: { __v: 1 },
      },
      options,
    );
  }

  async find({
    filter,
    select,
    options,
  }: {
    filter?: QueryFilter<TDocument>;
    select?: ProjectionType<TDocument>;
    options?: QueryOptions<TDocument>;
  }) {
    const query = this.model
      .find(filter || {}, undefined, options)
      .select(select || "");

    if (options?.populate) {
      query.populate(options.populate as PopulateOptions[]);
    }
    if (options?.lean) {
      query.lean(options.lean);
    }

    if (options?.limit) {
      query.limit(options.limit);
    }

    if (options?.skip) {
      query.skip(options.skip);
    }


    return await query.exec();
  }

  async findOneAndUpdate({
    filter,
    update,
    select,
    options,
  }: {
    filter?: QueryFilter<TDocument>;
    update: UpdateQuery<TDocument>;
    select?: ProjectionType<TDocument>;
    options?: QueryOptions<TDocument>;
  }) {
    const query = this.model
      .findOneAndUpdate(
        filter || {},
        {
          ...update,
          $inc: { __v: 1 },
        },
        {
          new: true,
          ...options,
        },
      )
      .select(select || "");

    if (options?.populate) {
      query.populate(options.populate as PopulateOptions[]);
    }

    return await query.exec();
  }

  async paginate({
    filter = {},
    page = 1,
    size = 5,
  }: {
    filter?: QueryFilter<TDocument>;
    page?: number;
    size?: number;
  }) {
    const currentPage = Math.max(1, Math.floor(page || 1));
    const limit = Math.max(1, Math.floor(size || 5));

    const skip = (currentPage - 1) * limit;

    const [results, docCount] = await Promise.all([
      this.model.find(filter).skip(skip).limit(limit),
      this.model.countDocuments(filter),
    ]);

    const pages = Math.ceil(docCount / limit);

    return {
      docCount,
      limit,
      pages,
      currentPage,
      results,
    };
  }
}
