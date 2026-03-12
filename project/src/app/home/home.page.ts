import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonList, IonItem, IonThumbnail, IonLabel } from '@ionic/angular/standalone';

import { ExampleComponent } from '../main-componente/main-componente.component';
import { ListaAppsComponent } from "../lista-apps/lista-apps.component";

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonCardContent,
    ExampleComponent,
    IonList,
    IonItem,
    IonThumbnail,
    IonLabel,
    ListaAppsComponent
],
})
export class HomePage {}