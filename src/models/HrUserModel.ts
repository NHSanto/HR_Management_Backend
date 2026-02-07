import { BaseModel } from './BaseModel';
import { HrUser } from '../types';

export class HrUserModel extends BaseModel<HrUser> {
  protected tableName = 'hr_users';

  async findByEmail(email: string): Promise<HrUser | undefined> {
    return this.db(this.tableName).where('email', email).first();
  }

  async emailExists(email: string): Promise<boolean> {
    const result = await this.findByEmail(email);
    return !!result;
  }
}

export const hrUserModel = new HrUserModel();
