import { Knex } from 'knex';
import db from '../config/database';

export abstract class BaseModel<T> {
  protected db: Knex;
  protected abstract tableName: string;

  constructor() {
    this.db = db;
  }

  async findAll(): Promise<T[]> {
    return this.db(this.tableName).select('*');
  }

  async findById(id: number): Promise<T | undefined> {
    return this.db(this.tableName).where('id', id).first();
  }

  async create(data: Partial<T>): Promise<T> {
    // MySQL doesn't support RETURNING, so we insert and then fetch
    const [insertId] = await this.db(this.tableName).insert(data);
    const result = await this.findById(insertId);
    return result as T;
  }

  async update(id: number, data: Partial<T>): Promise<T | undefined> {
    await this.db(this.tableName)
      .where('id', id)
      .update({ ...data, updated_at: new Date() });

    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    const deleted = await this.db(this.tableName).where('id', id).delete();
    return deleted > 0;
  }

  async exists(id: number): Promise<boolean> {
    const result = await this.db(this.tableName).where('id', id).first();
    return !!result;
  }
}
