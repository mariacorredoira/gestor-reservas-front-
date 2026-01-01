import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {HttpService} from '../../services/http/http.service';
import {ActivityRequest} from '../../models/activity-request.model';
import {Router} from '@angular/router';
import {ToastService} from '../../services/toast/toast.service';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {ActivityDetailResponse} from '../../models/activity-detail-response.model';

@Component({
  selector: 'app-create-activity',
  imports: [
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './create-activity.component.html',
  styleUrl: './create-activity.component.css'
})
export class CreateActivityComponent implements OnInit {
  createForm: FormGroup;
  activity?: ActivityDetailResponse;
  imageBase64: string;

  constructor(private readonly fb: FormBuilder, private readonly httpService: HttpService, private readonly router: Router, private readonly toastService: ToastService, private readonly dialogRef: MatDialogRef<CreateActivityComponent>,
              @Inject(MAT_DIALOG_DATA) public data?: { id: number }) {
    this.imageBase64 = '';
    this.createForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      date: ['', Validators.required],
      capacity: ['', Validators.required],
      image: [''],
      price: ['', Validators.required]
    });


  }


  ngOnInit(): void {

    // 👈 precargar datos si viene un id
    if (this.data?.id) {
      this.httpService.getDetails(this.data.id).subscribe(activity => {
        this.activity = activity;
        this.imageBase64 = this.activity.image;

        const dateObj = new Date(activity.date);

        const year = dateObj.getFullYear();
        const month = String(dateObj.getMonth() + 1).padStart(2, '0'); // Mes 0-indexado
        const day = String(dateObj.getDate()).padStart(2, '0');
        const hours = String(dateObj.getHours()).padStart(2, '0');
        const minutes = String(dateObj.getMinutes()).padStart(2, '0');

        const formattedDateTime = `${year}-${month}-${day}T${hours}:${minutes}`;

        this.createForm.patchValue({
          name: activity.name,
          description: activity.description,
          date: formattedDateTime,
          capacity: activity.capacity,
          price: activity.price
        });
      });
    }
  }

  // Actuializar actividad

  async updateActivity() {
    if (!this.createForm.valid) return;

    const activityRequest: ActivityRequest = {
      name: this.createForm.value.name,
      description: this.createForm.value.description,
      date: this.createForm.value.date,
      capacity: this.createForm.value.capacity,
      image: this.imageBase64,
      price: this.createForm.value.price
    };

    if (this.createForm.valid) {
      console.log('Datos del formulario:', this.createForm.value);
      this.httpService.updateActivity(this.data!.id, activityRequest).subscribe({
        next: (res) => {
          this.toastService.show('Actividad actualizada con éxito', false);
          this.closeModal(true);
        },
        error: (err) => {
          this.toastService.show('Error al actualizar la actividad', true);
        }
      });
    }
  }

  // Guardar actividad
  async saveActivity() {
    if (!this.createForm.valid) return;

    const activityRequest: ActivityRequest = {
      name: this.createForm.value.name,
      description: this.createForm.value.description,
      date: this.createForm.value.date,
      capacity: this.createForm.value.capacity,
      image: this.imageBase64,
      price: this.createForm.value.price
    };

    if (this.createForm.valid) {
      console.log('Datos del formulario:', this.createForm.value);
      this.httpService.createActivity(activityRequest).subscribe({
        next: (res) => {
          this.toastService.show('Actividad registrada con éxito', false);
          this.closeModal(true);
        },
        error: (err) => {
          this.toastService.show('Error al registrar la actividad', true);
        }
      });
    }
  }

  closeModal(reload: boolean): void {
    this.dialogRef.close({"reload": reload});
  }

  async onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];
    this.imageBase64 = await this.fileToBase64(file);
  }

  fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
    });
  }


}
