import { Injectable } from '@angular/core';
import { NotificationComponent } from './notification/notification.component';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private notificationComponent!: NotificationComponent;

  register(component: NotificationComponent) {
    this.notificationComponent = component;
  }

  notify(message: string) {
    if (this.notificationComponent) {
      this.notificationComponent.show(message);
    } else {
      console.warn("NotificationComponent non enregistré");
    }
  }
}
