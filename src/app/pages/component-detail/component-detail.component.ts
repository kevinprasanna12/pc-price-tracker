import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { ToastrService } from 'ngx-toastr';

import { ComponentService } from '../../core/services/component.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-component-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  templateUrl: './component-detail.component.html',
  styleUrls: ['./component-detail.component.css']
})
export class ComponentDetailComponent implements OnInit {
  component: any = null;
  isLoading = true;
  isLoggedIn = false;

  constructor(
    private route: ActivatedRoute,
    private componentService: ComponentService,
    private authService: AuthService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const componentId = this.route.snapshot.paramMap.get('id');
    this.isLoggedIn = this.authService.isAuthenticated();

    if (componentId) {
      this.componentService.getComponentById(componentId).subscribe({
        next: (data) => {
          this.component = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error(err);
          this.toastr.error('Could not load component details.');
          this.isLoading = false;
        }
      });
    }
  }

  trackComponent(): void {
    if (!this.component || !this.isLoggedIn) return;
    this.componentService.trackComponent(this.component._id).subscribe({
      next: () => this.toastr.success(`Now tracking ${this.component.name}!`),
      error: () => this.toastr.error('Failed to track component.')
    });
  }

  setPriceAlert(): void {
    if (!this.component || !this.isLoggedIn) return;
    const targetPrice = prompt('Enter your target price:', this.component.currentPrice.toString());
    if (targetPrice && !isNaN(parseFloat(targetPrice))) {
      this.componentService.setPriceAlert(this.component._id, parseFloat(targetPrice)).subscribe({
        next: () => this.toastr.success(`Price alert set for ${this.component.name} at $${targetPrice}!`),
        error: () => this.toastr.error('Failed to set price alert.')
      });
    }
  }
}