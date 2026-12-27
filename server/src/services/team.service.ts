import { prisma } from '../config/prisma.js';
import * as employeeModel from '../models/employee.model.js';
import * as fixedCostModel from '../models/fixed-cost.model.js';
import * as orderModel from '../models/order.model.js';
import * as timeEntryModel from '../models/time-entry.model.js';
import { notFound } from '../utils/app-error.js';
import { toDate, toDay, today } from '../utils/date.js';
import { plain } from '../utils/plain.js';
import type {
  EmployeeCreate, EmployeeUpdate, FixedCostCreate, FixedCostUpdate, TimeCreate, TimeUpdate,
} from '../validators/team.validator.js';

type FixedCostRow = Awaited<ReturnType<typeof fixedCostModel.create>>;
type EmployeeRow = Awaited<ReturnType<typeof employeeModel.create>>;
type TimeRow = Awaited<ReturnType<typeof timeEntryModel.create>>;

const toFixedCost = ({ companyId: _companyId, createdAt: _createdAt, ...rest }: FixedCostRow) => plain(rest);
const toEmployee = ({ companyId: _companyId, createdAt: _createdAt, ...rest }: EmployeeRow) => plain(rest);
const toTime = ({ companyId: _companyId, createdAt: _createdAt, employeeId, orderId, date, ...rest }: TimeRow) => ({
  ...plain(rest), date: toDay(date), emp: employeeId, order: orderId ?? '',
});

/** Without this check a company could link its rows to another company's employees. */
export async function assertEmployees(companyId: string, ids: string[]) {
  if ((await employeeModel.countOwned(prisma, companyId, ids)) !== new Set(ids).size) throw notFound('Employee');
}

export const listFixedCosts = async (companyId: string) => (await fixedCostModel.findMany(prisma, companyId)).map(toFixedCost);
export const createFixedCost = async (companyId: string, body: FixedCostCreate) =>
  toFixedCost(await fixedCostModel.create(prisma, companyId, body));
export const updateFixedCost = async (companyId: string, id: string, body: FixedCostUpdate) =>
  toFixedCost(await fixedCostModel.update(prisma, companyId, id, body));
export const removeFixedCost = (companyId: string, id: string) => fixedCostModel.remove(prisma, companyId, id);

export const listEmployees = async (companyId: string) => (await employeeModel.findMany(prisma, companyId)).map(toEmployee);
export const createEmployee = async (companyId: string, body: EmployeeCreate) =>
  toEmployee(await employeeModel.create(prisma, companyId, body));
export const updateEmployee = async (companyId: string, id: string, body: EmployeeUpdate) =>
  toEmployee(await employeeModel.update(prisma, companyId, id, body));
/** The database also removes the employee from the teams and deletes their hours, like the app does. */
export const removeEmployee = (companyId: string, id: string) => employeeModel.remove(prisma, companyId, id);

async function timeData(companyId: string, { emp, order, date, ...rest }: TimeUpdate) {
  if (emp) await assertEmployees(companyId, [emp]);
  if (order && !(await orderModel.count(prisma, companyId, order))) throw notFound('Order');
  return {
    ...rest,
    ...(emp && { employeeId: emp }),
    ...(order !== undefined && { orderId: order || null }),
    ...(date && { date: toDate(date) }),
  };
}

export const listTimes = async (companyId: string) => (await timeEntryModel.findMany(prisma, companyId)).map(toTime);
export async function createTime(companyId: string, { id, ...body }: TimeCreate) {
  const data = await timeData(companyId, { ...body, date: body.date ?? today() });
  return toTime(await timeEntryModel.create(prisma, companyId, { ...data, id, employeeId: body.emp, date: toDate(body.date ?? today()) }));
}
export const updateTime = async (companyId: string, id: string, body: TimeUpdate) =>
  toTime(await timeEntryModel.update(prisma, companyId, id, await timeData(companyId, body)));
export const removeTime = (companyId: string, id: string) => timeEntryModel.remove(prisma, companyId, id);
