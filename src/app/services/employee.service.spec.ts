import { TestBed } from '@angular/core/testing';
import { EmployeeService } from './employee.service';

describe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeService);
  });

  it('seeds at least 100 employees and 10 groups', () => {
    expect(service.totalCount()).toBeGreaterThanOrEqual(100);
    expect(service.groups.length).toBe(10);
  });

  it('combines search parameters using AND logic', () => {
    service.updateFilter({ keyword: 'a', group: 'Engineering' });
    const results = service.filteredEmployees();

    expect(results.length).toBeGreaterThan(0);
    for (const emp of results) {
      const matchesKeyword =
        `${emp.firstName} ${emp.lastName}`.toLowerCase().includes('a') ||
        emp.username.toLowerCase().includes('a');
      expect(matchesKeyword).toBeTrue();
      expect(emp.group).toBe('Engineering');
    }
  });

  it('preserves filter state across service reads', () => {
    service.updateFilter({ keyword: 'budi', group: 'Finance & Accounting' });
    service.setPageSize(25);

    expect(service.listState().filter.keyword).toBe('budi');
    expect(service.listState().filter.group).toBe('Finance & Accounting');
    expect(service.listState().pageSize).toBe(25);
  });

  it('updates and deletes employees in memory', () => {
    const initialCount = service.totalCount();
    const target = service.pagedEmployees()[0];

    service.updateEmployee(target.username, {
      ...target,
      firstName: 'UpdatedName',
    });
    expect(service.getByUsername(target.username)?.firstName).toBe('UpdatedName');

    service.deleteEmployee(target.username);
    expect(service.totalCount()).toBe(initialCount - 1);
    expect(service.getByUsername(target.username)).toBeUndefined();
  });
});
