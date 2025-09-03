import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { ToastrService } from 'ngx-toastr';

import { BuildService } from '../../core/services/build.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-public-builds',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatPaginatorModule,
  ],
  templateUrl: './public-builds.component.html',
  styleUrls: ['./public-builds.component.css'],
})
export class PublicBuildsComponent implements OnInit {
  builds: any[] = [];
  isLoading = true;
  isLoggedIn = false;
  
  // Paginator properties
  totalBuilds = 0;
  pageSize = 10;
  currentPage = 0;
  pageSizeOptions = [5, 10, 25];

  constructor(
    private buildService: BuildService,
    private authService: AuthService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isAuthenticated();
    this.loadBuilds();
  }

  loadBuilds(): void {
    this.isLoading = true;
    this.buildService.getPublicBuilds(this.currentPage + 1, this.pageSize).subscribe({
      next: (data) => {
        this.builds = data.builds;
        this.totalBuilds = data.total;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching public builds', err);
        this.toastr.error('Could not load public builds.');
        this.isLoading = false;
      },
    });
  }
  
  handlePageEvent(event: PageEvent): void {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex;
    this.loadBuilds();
  }

  likeBuild(buildId: string, event: Event): void {
    event.stopPropagation(); // Prevent navigation when clicking the like button
    if (!this.isLoggedIn) {
      this.toastr.info('You must be logged in to like a build.');
      return;
    }

    this.buildService.likeBuild(buildId).subscribe({
      next: (updatedBuild) => {
        const index = this.builds.findIndex(b => b._id === buildId);
        if (index > -1) {
          this.builds[index].likes = updatedBuild.likes;
        }
        this.toastr.success('Thanks for the like!');
      },
      error: () => {
        this.toastr.error('Failed to like the build.');
      }
    });
  }
}