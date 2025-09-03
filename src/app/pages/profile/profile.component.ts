import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { ToastrService } from 'ngx-toastr';

import { AuthService } from '../../core/services/auth.service';
import { BuildService } from '../../core/services/build.service';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatListModule,
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  builds: any[] = [];
  isLoading = true;

  constructor(
    private authService: AuthService,
    private buildService: BuildService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe((user) => {
      this.user = user;
    });
    this.loadUserBuilds();
  }

  loadUserBuilds(): void {
    this.isLoading = true;
    this.buildService.getUserBuilds().subscribe({
      next: (data) => {
        this.builds = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching user builds', err);
        this.toastr.error('Could not load your builds.');
        this.isLoading = false;
      },
    });
  }
  
  deleteBuild(buildId: string): void {
    if (confirm('Are you sure you want to delete this build? This cannot be undone.')) {
      this.buildService.deleteBuild(buildId).subscribe({
        next: () => {
          this.toastr.success('Build deleted successfully.');
          this.builds = this.builds.filter(b => b._id !== buildId);
        },
        error: () => {
          this.toastr.error('Failed to delete build.');
        }
      });
    }
  }
}