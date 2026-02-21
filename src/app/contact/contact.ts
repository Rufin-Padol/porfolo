import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

emailCopied = signal(false);

  copyEmail() {
    const email = 'rufin@example.com'; // Remplacer par votre vrai email
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        this.emailCopied.set(true);
        setTimeout(() => this.emailCopied.set(false), 2000);
      });
    } else {
      // Fallback pour navigateurs anciens
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      
      this.emailCopied.set(true);
      setTimeout(() => this.emailCopied.set(false), 2000);
    }
  }
}
