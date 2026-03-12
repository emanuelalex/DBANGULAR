import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { IonList, IonItem, IonThumbnail, IonLabel } from "@ionic/angular/standalone";

@Component({
  selector: 'app-lista-apps',
  templateUrl: './lista-apps.component.html',
  styleUrls: ['./lista-apps.component.scss'],
  standalone: true,
  imports: [IonList, IonItem, IonThumbnail, IonLabel]
})
export class ListaAppsComponent {

  constructor(private alertController: AlertController) {}

  async mostrarDescripcion(nombre: string, descripcion: string) {

    const alert = await this.alertController.create({
      header: nombre,
      message: descripcion,
      buttons: ['Cerrar']
    });

    await alert.present();

  }

}