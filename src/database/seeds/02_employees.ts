import { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // Clear existing entries
  await knex('attendance').del();
  await knex('employees').del();

  // Insert seed entries
  await knex('employees').insert([
    {
      name: 'John Doe',
      age: 30,
      designation: 'Software Engineer',
      hiring_date: '2023-01-15',
      date_of_birth: '1994-05-20',
      salary: 75000.0,
    },
    {
      name: 'Jane Smith',
      age: 28,
      designation: 'Product Manager',
      hiring_date: '2023-03-01',
      date_of_birth: '1996-08-12',
      salary: 85000.0,
    },
    {
      name: 'Rahim Ahmed',
      age: 35,
      designation: 'Senior Developer',
      hiring_date: '2022-06-20',
      date_of_birth: '1989-11-30',
      salary: 95000.0,
    },
    {
      name: 'Sarah Johnson',
      age: 26,
      designation: 'UI/UX Designer',
      hiring_date: '2024-01-10',
      date_of_birth: '1998-02-14',
      salary: 65000.0,
    },
    {
      name: 'Michael Brown',
      age: 32,
      designation: 'DevOps Engineer',
      hiring_date: '2023-07-01',
      date_of_birth: '1992-09-05',
      salary: 80000.0,
    },
  ]);
}
