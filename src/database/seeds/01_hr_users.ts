import { Knex } from 'knex';
import bcrypt from 'bcryptjs';

export async function seed(knex: Knex): Promise<void> {
  // Clear existing entries
  await knex('hr_users').del();

  // Create password hashes
  const password1 = await bcrypt.hash('admin123', 10);
  const password2 = await bcrypt.hash('hr123456', 10);

  // Insert seed entries
  await knex('hr_users').insert([
    {
      email: 'admin@hrm.com',
      password_hash: password1,
      name: 'Admin User',
    },
    {
      email: 'hr@hrm.com',
      password_hash: password2,
      name: 'HR Manager',
    },
  ]);
}
