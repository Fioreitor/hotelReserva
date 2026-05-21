import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent,
  IonItem,
  IonLabel,
  IonNote,
  IonIcon,
  IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { mailOutline, skullOutline, constructOutline, fingerPrintOutline } from 'ionicons/icons';

@Component({
  selector: 'app-cv-panel',
  templateUrl: './cv-panel.page.html',
  styleUrls: ['./cv-panel.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule,
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardContent,
    IonItem,
    IonLabel,
    IonNote,
    IonIcon,
    IonButton
  ]
})
export class CvPanelPage implements OnInit {
  // Declaramos el formulario
  cvForm!: FormGroup;

  // Ruta a tu imagen de referencia (COLÓCALA EN ESTA CARPETA)
  public agentImageUrl = 'assets/images/image_0.jpg';

  // Datos para poblar los campos (puedes cambiarlos)
  public operativeData = {
    operativeId: 'KUSANAGI_M_S9_001',
    rank: 'MAJOR',
    specialization: 'CYBERNETIC_WARFARE / TACTICAL_LEAD',
    clearance: 'OMEGA',
    status: 'ACTIVE_SERVICE'
  };

  constructor(private fb: FormBuilder) {
    addIcons({ mailOutline, skullOutline, constructOutline, fingerPrintOutline });
  }

  ngOnInit() {
    this.inicializarFormulario();
  }

  inicializarFormulario() {
    // Creamos el formulario reactivo para que los datos sean 'vivos'
    this.cvForm = this.fb.group({
      id: [{ value: this.operativeData.operativeId, disabled: true }],
      rank: [{ value: this.operativeData.rank, disabled: true }],
      spec: [{ value: this.operativeData.specialization, disabled: true }],
      clearance: [{ value: this.operativeData.clearance, disabled: true }],
      status: [{ value: this.operativeData.status, disabled: true }],
      // Campo de contacto editable
      operOper: ['GHOST_INT_SHELL']
    });
  }

  // Método de contacto (Opcional)
  contactOperative() {
    console.log('>> Solicitud de contacto enviada al operador:', this.cvForm.get('operOper')?.value);
  }
}