import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { ToastrService } from 'ngx-toastr';

import { BuildService } from '../../core/services/build.service';
import { ComponentService } from '../../core/services/component.service';

@Component({
  selector: 'app-build-editor',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatIconModule,
  ],
  templateUrl: './build-editor.component.html',
  styleUrls: ['./build-editor.component.css'],
})
export class BuildEditorComponent implements OnInit {
  buildForm: FormGroup;
  isLoading = false;
  isEditMode = false;
  buildId: string | null = null;
  totalPrice = 0;

  // Component selection
  componentCategories = ['CPU', 'Motherboard', 'GPU', 'RAM', 'Storage', 'PSU', 'Case', 'Cooler'];
  availableComponents: { [key: string]: any[] } = {};

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private buildService: BuildService,
    private componentService: ComponentService,
    private toastr: ToastrService
  ) {
    this.buildForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      isPublic: [false],
      components: this.fb.group({
        CPU: [null],
        Motherboard: [null],
        GPU: [null],
        RAM: [null],
        Storage: [null],
        PSU: [null],
        Case: [null],
        Cooler: [null],
      }),
    });
  }

  ngOnInit(): void {
    this.loadAllComponents();
    this.buildId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.buildId;

    if (this.isEditMode && this.buildId) {
      this.isLoading = true;
      this.buildService.getBuildById(this.buildId).subscribe({
        next: (build) => {
          this.buildForm.patchValue({
            name: build.name,
            description: build.description,
            isPublic: build.isPublic
          });
          const componentGroup = this.buildForm.get('components') as FormGroup;
          build.components.forEach((comp: any) => {
             componentGroup.get(comp.category)?.patchValue(comp._id);
          });
          this.calculateTotalPrice();
          this.isLoading = false;
        },
        error: () => this.router.navigate(['/my-builds/new'])
      });
    }

    this.buildForm.get('components')?.valueChanges.subscribe(() => {
      this.calculateTotalPrice();
    });
  }

  loadAllComponents(): void {
    this.componentCategories.forEach(category => {
      this.componentService.getComponents({ category }).subscribe(data => {
        this.availableComponents[category] = data.components;
      });
    });
  }
  
  getComponentControl(category: string) {
    return (this.buildForm.get('components') as FormGroup).get(category);
  }

  calculateTotalPrice(): void {
    let total = 0;
    const selectedComponents = (this.buildForm.get('components') as FormGroup).value;
    for (const category in selectedComponents) {
      const componentId = selectedComponents[category];
      if (componentId && this.availableComponents[category]) {
        const component = this.availableComponents[category].find(c => c._id === componentId);
        if (component) {
          total += component.currentPrice;
        }
      }
    }
    this.totalPrice = total;
  }

  onSubmit(): void {
    if (this.buildForm.invalid) {
      this.toastr.error('Please fill out all required fields.');
      return;
    }
    
    this.isLoading = true;
    const formValue = this.buildForm.value;
    const buildData = {
      name: formValue.name,
      description: formValue.description,
      isPublic: formValue.isPublic,
      components: Object.values(formValue.components).filter(id => id !== null) // Filter out nulls
    };
    
    const operation = this.isEditMode
      ? this.buildService.updateBuild(this.buildId!, buildData)
      : this.buildService.createBuild(buildData);

    operation.subscribe({
      next: () => {
        this.toastr.success(`Build ${this.isEditMode ? 'updated' : 'created'} successfully!`);
        this.router.navigate(['/profile']);
      },
      error: (err) => {
        this.toastr.error(err.error.message || 'An error occurred.');
        this.isLoading = false;
      },
      complete: () => this.isLoading = false
    });
  }
}