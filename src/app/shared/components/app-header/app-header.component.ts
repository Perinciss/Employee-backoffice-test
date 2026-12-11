import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../services/auth.service';
import { LeaveRequestService } from '../../../services/leave-request.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.scss',
})
export class AppHeaderComponent {
  private readonly auth = inject(AuthService);
  private readonly leaveService = inject(LeaveRequestService);
  private readonly router = inject(Router);

  readonly appName = environment.appName;
  readonly currentUser = this.auth.currentUser;
  readonly pendingLeaves = this.leaveService.pendingCount;

  signOut(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
