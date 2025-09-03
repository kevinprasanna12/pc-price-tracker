import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentService } from '../../core/services/component.service';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-component-list',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    RouterModule,
    MatCardModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatSelectModule, 
    MatButtonModule, 
    MatProgressSpinnerModule
  ],
  templateUrl: './component-list.component.html',
  styleUrls: ['./component-list.component.css']
})
export class ComponentListComponent implements OnInit {
  components: any[] = [];
  isLoading = false;
  
  filters = {
    category: '',
    brand: '',
    minPrice: null,
    maxPrice: null,
    sortBy: 'newest'
  };

  categories = ['CPU', 'GPU', 'Motherboard', 'RAM', 'Storage', 'PSU', 'Case', 'Cooler'];

  constructor(private componentService: ComponentService) {}

  ngOnInit(): void {
    this.loadComponents();
  }

  loadComponents(): void {
    this.isLoading = true;
    this.componentService.getComponents(this.filters).subscribe({
      next: (data) => {
        this.components = data.components;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching components', err);
        this.isLoading = false;
      }
    });
  }

  onFilterChange(): void {
    this.loadComponents();
  }

  clearFilters(): void {
    this.filters = {
      category: '',
      brand: '',
      minPrice: null,
      maxPrice: null,
      sortBy: 'newest'
    };
    this.loadComponents();
  }
}