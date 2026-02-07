import { Router } from 'express';
import { attendanceController } from '../controllers';
import { authenticate, validateBody, validateQuery } from '../middlewares';
import {
  createAttendanceSchema,
  updateAttendanceSchema,
  attendanceQuerySchema,
} from '../validations';

const router = Router();

// All routes are protected with JWT authentication
router.use(authenticate);

/**
 * @route GET /attendance
 * @desc List attendance entries (filterable by employee_id, date, range)
 * @access Private (JWT required)
 */
router.get('/', validateQuery(attendanceQuerySchema), (req, res) =>
  attendanceController.getAll(req, res)
);

/**
 * @route GET /attendance/:id
 * @desc Get a single attendance entry
 * @access Private (JWT required)
 */
router.get('/:id', (req, res) => attendanceController.getById(req, res));

/**
 * @route POST /attendance
 * @desc Create or upsert attendance
 * @access Private (JWT required)
 */
router.post('/', validateBody(createAttendanceSchema), (req, res) =>
  attendanceController.create(req, res)
);

/**
 * @route PUT /attendance/:id
 * @desc Update an attendance entry
 * @access Private (JWT required)
 */
router.put('/:id', validateBody(updateAttendanceSchema), (req, res) =>
  attendanceController.update(req, res)
);

/**
 * @route DELETE /attendance/:id
 * @desc Delete an attendance entry
 * @access Private (JWT required)
 */
router.delete('/:id', (req, res) => attendanceController.delete(req, res));

export default router;
