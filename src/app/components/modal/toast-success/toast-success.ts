import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-toast-success',
  imports: [],
  templateUrl: './toast-success.html',
  styleUrl: './toast-success.css'
})
export class ToastSuccess {
message = signal<string | null>(null);
  visible = signal(false);

  show(msg: string) {
    this.message.set(msg);
    this.visible.set(true);

    setTimeout(() => this.visible.set(false), 2500); 
  }
}
