export class DatabaseRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    async create({ data, options, }) {
        return await this.model.create(data, options);
    }
    async findOne({ filter, select, options, }) {
        const doc = this.model.findOne(filter).select(select || "");
        if (options?.populate) {
            doc.populate(options.populate);
        }
        return await doc.exec();
    }
    async updateOne({ filter, update, options, }) {
        return await this.model.updateOne(filter, {
            ...update,
            $inc: { __v: 1 },
        }, options);
    }
    async find({ filter, select, options, }) {
        const query = this.model
            .find(filter || {}, undefined, options)
            .select(select || "");
        if (options?.populate) {
            query.populate(options.populate);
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
    async findOneAndUpdate({ filter, update, select, options, }) {
        const query = this.model
            .findOneAndUpdate(filter || {}, {
            ...update,
            $inc: { __v: 1 },
        }, {
            new: true,
            ...options,
        })
            .select(select || "");
        if (options?.populate) {
            query.populate(options.populate);
        }
        return await query.exec();
    }
    async paginate({ filter = {}, page = 1, size = 5, }) {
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
//# sourceMappingURL=database.repository.js.map