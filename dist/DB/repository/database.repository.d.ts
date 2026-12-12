import type { CreateOptions, HydratedDocument, Model, MongooseUpdateQueryOptions, ProjectionType, QueryFilter, QueryOptions, UpdateQuery } from "mongoose";
export declare abstract class DatabaseRepository<TDocument> {
    protected readonly model: Model<TDocument>;
    constructor(model: Model<TDocument>);
    create({ data, options, }: {
        data: Partial<TDocument>[];
        options?: CreateOptions;
    }): Promise<HydratedDocument<TDocument>[] | undefined>;
    findOne({ filter, select, options, }: {
        filter?: QueryFilter<TDocument>;
        select?: ProjectionType<TDocument>;
        options?: QueryOptions<TDocument>;
    }): Promise<import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    updateOne({ filter, update, options, }: {
        filter: QueryFilter<TDocument>;
        update: UpdateQuery<TDocument>;
        options?: MongooseUpdateQueryOptions<TDocument>;
    }): Promise<import("mongoose").UpdateWriteOpResult>;
    find({ filter, select, options, }: {
        filter?: QueryFilter<TDocument>;
        select?: ProjectionType<TDocument>;
        options?: QueryOptions<TDocument>;
    }): Promise<import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>>[]>;
    findOneAndUpdate({ filter, update, select, options, }: {
        filter?: QueryFilter<TDocument>;
        update: UpdateQuery<TDocument>;
        select?: ProjectionType<TDocument>;
        options?: QueryOptions<TDocument>;
    }): Promise<import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
        __v: number;
    } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    paginate({ filter, page, size, }: {
        filter?: QueryFilter<TDocument>;
        page?: number;
        size?: number;
    }): Promise<{
        docCount: number;
        limit: number;
        pages: number;
        currentPage: number;
        results: import("mongoose").IfAny<TDocument, any, import("mongoose").Document<unknown, {}, TDocument, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<TDocument> & {
            __v: number;
        } & import("mongoose").AddDefaultId<TDocument, {}, import("mongoose").DefaultSchemaOptions>>[];
    }>;
}
//# sourceMappingURL=database.repository.d.ts.map