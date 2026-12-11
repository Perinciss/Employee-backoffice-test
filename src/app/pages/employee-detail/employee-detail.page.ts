import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { EmployeeService } from '../../services/employee.service';
import { RupiahPipe } from '../../shared/pipes/rupiah.pipe';
import {
  formatDateTimeDisplay,
  getFullName,
  getInitials,
  getStatusModifier,
} from '../../utils/transformers/employee.transformer';

@Component({
  selector: 'app-employee-detail-page',
  standalone: true,
  imports: [RouterLink, RupiahPipe],
  templateUrl: './employee-detail.page.html',
  styleUrl: './employee-detail.page.scss',
})
export class EmployeeDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly employeeService = inject(EmployeeService);

  private readonly usernameParam = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('username') ?? '')),
    { initialValue: '' }
  );

  readonly employee = computed(() => {
    const username = this.usernameParam();
    return username ? this.employeeService.getByUsername(username) : undefined;
  });

  readonly getFullName = getFullName;
  readonly getInitials = getInitials;
  readonly getStatusModifier = getStatusModifier;
  readonly formatDateTimeDisplay = formatDateTimeDisplay;

  onOk(): void {
    this.router.navigate(['/employees']);
  }
}
