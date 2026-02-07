import { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // Get employee IDs
  const employees = await knex('employees').select('id');

  if (employees.length === 0) {
    console.log('No employees found. Skipping attendance seed.');
    return;
  }

  // Clear existing attendance entries
  await knex('attendance').del();

  const attendanceRecords: Array<{
    employee_id: number;
    date: string;
    check_in_time: string;
  }> = [];

  // Generate attendance for last 30 days
  const today = new Date();

  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue;

    const dateStr = date.toISOString().split('T')[0];

    for (const employee of employees) {
      // Random chance of absence (10%)
      if (Math.random() < 0.1) continue;

      // Generate random check-in time between 08:30 and 10:30
      const hour = 8 + Math.floor(Math.random() * 2);
      const minute = Math.floor(Math.random() * 60);
      const checkInTime = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}:00`;

      attendanceRecords.push({
        employee_id: employee.id,
        date: dateStr!,
        check_in_time: checkInTime,
      });
    }
  }

  // Insert in batches
  const batchSize = 100;
  for (let i = 0; i < attendanceRecords.length; i += batchSize) {
    const batch = attendanceRecords.slice(i, i + batchSize);
    await knex('attendance').insert(batch);
  }

  console.log(`Inserted ${attendanceRecords.length} attendance records.`);
}
