import { Injectable, inject } from '@angular/core';
import {
  AttendanceDayRecord,
  AttendanceDayStatus,
  MonthOption,
  MonthlyAttendanceRecord,
} from '../models/attendance.model';
import { Employee } from '../models/employee.model';
import { EmployeeService } from './employee.service';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

@Injectable({ providedIn: 'root' })
export class AttendanceService {
  private readonly employeeService = inject(EmployeeService);

  readonly monthOptions: readonly MonthOption[] = this.buildRecentMonths(6);

  getMonthlyAttendance(monthKey: string): MonthlyAttendanceRecord[] {
    const [yearStr, monthStr] = monthKey.split('-');
    const year = Number(yearStr);
    const monthIndex = Number(monthStr) - 1;
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    return this.employeeService
      .filteredByNone()
      .map((employee) => this.buildEmployeeMonth(employee, monthKey, year, monthIndex, daysInMonth));
  }

  private buildEmployeeMonth(
    employee: Employee,
    monthKey: string,
    year: number,
    monthIndex: number,
    daysInMonth: number
  ): MonthlyAttendanceRecord {
    const days: AttendanceDayRecord[] = [];
    let workingDays = 0;
    let present = 0;
    let late = 0;
    let leave = 0;
    let absent = 0;

    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(year, monthIndex, day);
      const dayOfWeek = dateObj.getDay();
      const dateStr = `${monthKey}-${String(day).padStart(2, '0')}`;
      const weekday = WEEKDAYS[dayOfWeek];

      if (dayOfWeek === 0 || dayOfWeek === 6) {
        days.push({ day, date: dateStr, weekday, status: 'Weekend' });
        continue;
      }

      workingDays += 1;
      const roll = hashSeed(`${employee.username}:${monthKey}:${day}`) % 100;
      let status: AttendanceDayStatus;

      if (employee.status === 'On Leave' && day >= 8 && day <= 15) {
        status = 'Leave';
      } else if (employee.status === 'Inactive') {
        status = roll < 70 ? 'Absent' : 'Leave';
      } else if (roll < 79) {
        status = 'Present';
      } else if (roll < 91) {
        status = 'Late';
      } else if (roll < 97) {
        status = 'Leave';
      } else {
        status = 'Absent';
      }

      if (status === 'Present') {
        present += 1;
        const inMin = 25 + (roll % 34); // 08:25 - 08:58
        const outMin = 15 + (roll % 40); // 17:15 - 17:54
        days.push({
          day,
          date: dateStr,
          weekday,
          status,
          checkIn: `08:${String(inMin).padStart(2, '0')}`,
          checkOut: `17:${String(outMin).padStart(2, '0')}`,
        });
      } else if (status === 'Late') {
        late += 1;
        const inMin = 6 + (roll % 39); // 09:06 - 09:44
        const outMin = 20 + (roll % 35); // 18:20 - 18:54
        days.push({
          day,
          date: dateStr,
          weekday,
          status,
          checkIn: `09:${String(inMin).padStart(2, '0')}`,
          checkOut: `18:${String(outMin).padStart(2, '0')}`,
        });
      } else if (status === 'Leave') {
        leave += 1;
        days.push({ day, date: dateStr, weekday, status });
      } else {
        absent += 1;
        days.push({ day, date: dateStr, weekday, status });
      }
    }

    const attended = present + late;
    const attendanceRate = workingDays > 0 ? Math.round((attended / workingDays) * 100) : 0;

    return {
      employee,
      monthKey,
      workingDays,
      present,
      late,
      leave,
      absent,
      attendanceRate,
      days,
    };
  }

  private buildRecentMonths(count: number): MonthOption[] {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric',
    });

    const options: MonthOption[] = [];
    for (let offset = 0; offset < count; offset++) {
      const target = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      const key = `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, '0')}`;
      options.push({
        key,
        label: formatter.format(target),
      });
    }
    return options;
  }
}
