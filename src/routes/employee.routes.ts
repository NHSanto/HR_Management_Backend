import { Router } from 'express';
import { employeeController } from '../controllers';
import { authenticate, validateBody, validateQuery } from '../middlewares';
import { createEmployeeSchema, updateEmployeeSchema, employeeQuerySchema } from '../validations';
import upload from '../config/multer';

const router = Router();

// All routes are protected with JWT authentication
router.use(authenticate);

/**
 * @route GET /employees
 * @desc List all employees (with optional pagination & filters)
 * @access Private (JWT required)
 */
router.get('/', validateQuery(employeeQuerySchema), (req, res) =>
  employeeController.getAll(req, res)
);

/**
 * @route GET /employees/:id
 * @desc Get a single employee by ID
 * @access Private (JWT required)
 */
router.get('/:id', (req, res) => employeeController.getById(req, res));

/**
 * @route POST /employees
 * @desc Create a new employee (supports multipart form-data for photo)
 * @access Private (JWT required)
 */
router.post('/', upload.single('photo'), validateBody(createEmployeeSchema), (req, res) =>
  employeeController.create(req, res)
);

/**
 * @route PUT /employees/:id
 * @desc Update employee details (also allow updating/replacing photo)
 * @access Private (JWT required)
 */
router.put('/:id', upload.single('photo'), validateBody(updateEmployeeSchema), (req, res) =>
  employeeController.update(req, res)
);

/**
 * @route DELETE /employees/:id
 * @desc Delete an employee
 * @access Private (JWT required)
 */
router.delete('/:id', (req, res) => employeeController.delete(req, res));

export default router;
