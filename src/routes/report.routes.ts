import { Router } from 'express';
import { attendanceController } from '../controllers';
import { authenticate, validateQuery } from '../middlewares';
import { attendanceReportSchema } from '../validations';

const router = Router();

// All routes are protected with JWT authentication
router.use(authenticate);

/**
 * @route GET /reports/attendance
 * @desc Monthly attendance summary
 * @query month=YYYY-MM (required), optional employee_id
 * @response per employee: employee_id, name, days_present, times_late
 * @access Private (JWT required)
 */
router.get('/attendance', validateQuery(attendanceReportSchema), (req, res) =>
  attendanceController.getReport(req, res)
);

export default router;
