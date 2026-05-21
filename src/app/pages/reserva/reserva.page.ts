import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonItem, 
  IonLabel, 
  IonInput, 
  IonIcon, 
  IonNote 
} from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular'; 
import { addIcons } from 'ionicons';
import { personOutline, calendarOutline, moonOutline, bedOutline, checkmarkCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-reserva',
  templateUrl: './reserva.page.html',
  styleUrls: ['./reserva.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule,
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    IonItem, 
    IonLabel, 
    IonInput, 
    IonIcon, 
    IonNote
  ],
  providers: [AlertController] 
})
export class ReservaPage implements OnInit {
  reservaForm!: FormGroup;
  fechaMinima!: string;

  
  constructor(
    private fb: FormBuilder,
    private alertController: AlertController 
  ) {
    addIcons({ personOutline, calendarOutline, moonOutline, bedOutline, checkmarkCircleOutline });
  }

  ngOnInit() {
    this.establecerFechaMinima();
    this.inicializarFormulario();
  }

  establecerFechaMinima() {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    this.fechaMinima = `${anio}-${mes}-${dia}`;
  }

  inicializarFormulario() {
    this.reservaForm = this.fb.group({
      nombreCliente: ['', [Validators.required, Validators.minLength(3)]],
      fechaIngreso: ['', [Validators.required, this.validarFechaActual.bind(this)]],
      numeroNoches: ['', [Validators.required, Validators.min(1)]],
      numeroHabitacion: ['', [Validators.required, Validators.pattern('^[0-9]{3}$')]]
    });
  }

  validarFechaActual(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const fechaSeleccionada = control.value.split('T')[0];
    return fechaSeleccionada < this.fechaMinima ? { fechaInvalida: true } : null;
  }

  get f() {
    return this.reservaForm.controls;
  }

  
  async onReservar() {
    if (this.reservaForm.valid) {
      
      
      console.log('=== ¡RESERVA REGISTRADA EN CONSOLA! ===');
      console.table(this.reservaForm.value);

     
      const alerta = await this.alertController.create({
        header: 'SECTION_9 // SYSTEM',
        subHeader: 'TRANSMISIÓN EXITOSA',
        message: `La reserva para [${this.reservaForm.value.nombreCliente}] en la habitación [${this.reservaForm.value.numeroHabitacion}] ha sido procesada y guardada en el núcleo de datos.`,
        buttons: [
          {
            text: 'ENTENDIDO',
            role: 'confirm',
            handler: () => {
              console.log('>> Alerta cerrada por el operador.');
            }
          }
        ]
      });

      
      await alerta.present();

      // limpiar el formulario por completo
      this.reservaForm.reset({
        nombreCliente: '',
        fechaIngreso: this.fechaMinima, // fecha de hoy por defecto para que no quede vacío
        numeroNoches: '',
        numeroHabitacion: ''
      });
    }
  }
}