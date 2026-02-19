import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  isDarkMode = signal<boolean>(true); // Empezamos en modo oscuro

  toggleTheme() {
    this.isDarkMode.set(!this.isDarkMode());
    // Añadimos o quitamos una clase al body del HTML
    if (this.isDarkMode()) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }
}
