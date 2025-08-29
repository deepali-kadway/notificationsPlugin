import { Component, OnInit } from '@angular/core';
import {
  LocalNotifications,
  PermissionStatus,
  ScheduleOptions,
  LocalNotificationSchema,
} from '@capacitor/local-notifications';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
  constructor() {
    LocalNotifications.addListener(
      'localNotificationReceived',
      (notification) => {
        if (notification.id === 3) {
          // Reschedule the next one
          this.scheduleNotification3(50);
        }
      }
    );
  }

  async requestPermission() {
    // request permission for sending notification
    let permissionStatus: PermissionStatus =
      await LocalNotifications.requestPermissions();
    //if permissionStatus display value is Not granted
    if (permissionStatus.display != 'granted') {
      console.log('Permission Not Granted');
    }
  }
  async scheduleNotification1(seconds: number) {
    try {
      await LocalNotifications.schedule({
        notifications: [
          {
            id: 1,
            title: 'You have a Task coming up',
            body: 'Take your cat out for a walk',
            schedule: {
              at: new Date(
                //get current time
                new Date().getTime() +
                  // add 10 seconds
                  seconds * 1000
              ),
            },
            extra: {
              data: 'notification_after_10_seconds',
              userId: 123,
              foreground: true,
            },
          },
        ],
      });
      console.log('Notification 1 scheduled successfully');
    } catch (error) {
      console.error('Error Scheduling Notification 1: ', error);
    }
  }

  async scheduleNotification2(hours: number) {
    try {
      await LocalNotifications.schedule({
        notifications: [
          {
            id: 2,
            title: 'Evening Reminder',
            body: 'Time for your evening walk',
            schedule: {
              at: new Date(new Date().setHours(20, 0, 0, 0)),
              repeats: true,
              every: 'day',
            },
            extra: {
              data: 'notification_daily_8PM',
              userId: 123,
              foreground: true,
            },
          },
        ],
      });
      console.log('Notification 2 scheduled successfully');
    } catch (error) {
      console.error('Error Scheduling Notification 2: ', error);
    }
  }

  async scheduleNotification3(seconds: number) {
    try {
      await LocalNotifications.schedule({
        notifications: [
          {
            id: 3,
            title: 'Recurring Task',
            body: 'Time for your 50-secs reminder',
            schedule: {
              at: new Date(
                new Date().getTime() + seconds * 1000 // 50 seconds
              ),
            },
            extra: {
              data: 'recurring_notification_50_secs',
              interval: seconds,
              foreground: true,
            },
          },
        ],
      });
      console.log('First recurring notification scheduled');
    } catch (error) {
      console.error('Error Scheduling Recurring Notification: ', error);
    }
  }
}
