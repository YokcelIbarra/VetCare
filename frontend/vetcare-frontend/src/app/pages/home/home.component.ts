import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="hero-content">
        <span class="badge">Sistema de Gestión Veterinaria</span>

        <h1>Panel VetCare</h1>

        <p>
          VetCare es una aplicación web para apoyar la gestión básica de una clínica veterinaria.
          Desde este panel se pueden administrar dueños, mascotas, veterinarios, citas e historias
          médicas de forma sencilla.
        </p>

        <div class="actions">
          <a routerLink="/owners" class="btn primary">Gestionar dueños</a>
          <a routerLink="/appointments" class="btn secondary">Ver citas</a>
        </div>
      </div>

      <div class="hero-card">
        <div class="pet-icon">🐾</div>
        <h2>VetCare</h2>
        <p>Control organizado de mascotas, citas y atención médica veterinaria.</p>
      </div>
    </section>

    <section class="modules">
      <article class="module-card">
        <h3>Dueños</h3>
        <p>Registro y administración de propietarios de mascotas.</p>
        <a routerLink="/owners">Ir a dueños</a>
      </article>

      <article class="module-card">
        <h3>Mascotas</h3>
        <p>Gestión de mascotas asociadas a cada dueño.</p>
        <a routerLink="/pets">Ir a mascotas</a>
      </article>

      <article class="module-card">
        <h3>Veterinarios</h3>
        <p>Control de veterinarios y especialidades disponibles.</p>
        <a routerLink="/veterinarians">Ir a veterinarios</a>
      </article>

      <article class="module-card">
        <h3>Citas</h3>
        <p>Programación, edición, cancelación y cierre de citas veterinarias.</p>
        <a routerLink="/appointments">Ir a citas</a>
      </article>

      <article class="module-card">
        <h3>Historias médicas</h3>
        <p>Registro de diagnósticos, tratamientos y observaciones por mascota.</p>
        <a routerLink="/medical-records">Ir a historias</a>
      </article>
    </section>

    <footer class="footer-info">
      <p>Proyecto académico de Diseño de Software Virtual - ITM.</p>
      <p>Presentado por: Yokcel Alejandro Ibarra Gaviria.</p>
    </footer>
  `,
  styles: [`
    .hero {
      max-width: 1100px;
      margin: 30px auto;
      padding: 40px;
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 30px;
      align-items: center;
      background: linear-gradient(135deg, #e8f6f3, #ffffff);
      border-radius: 18px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
    }

    .badge {
      display: inline-block;
      margin-bottom: 14px;
      padding: 7px 14px;
      border-radius: 999px;
      background-color: #d1f2eb;
      color: #117864;
      font-weight: 600;
      font-size: 14px;
    }

    h1 {
      margin: 0 0 14px;
      font-size: 42px;
      color: #1f2937;
    }

    .hero-content p {
      max-width: 720px;
      color: #4b5563;
      line-height: 1.6;
      font-size: 16px;
    }

    .actions {
      display: flex;
      gap: 12px;
      margin-top: 24px;
      flex-wrap: wrap;
    }

    .btn {
      padding: 12px 18px;
      border-radius: 10px;
      text-decoration: none;
      font-weight: 600;
      transition: 0.2s;
    }

    .btn:hover {
      transform: translateY(-1px);
      opacity: 0.92;
    }

    .primary {
      background-color: #117864;
      color: white;
    }

    .secondary {
      background-color: #e5e7eb;
      color: #1f2937;
    }

    .hero-card {
      background-color: white;
      border-radius: 18px;
      padding: 28px;
      text-align: center;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
    }

    .pet-icon {
      font-size: 58px;
      margin-bottom: 12px;
    }

    .hero-card h2 {
      margin: 0 0 10px;
      color: #117864;
    }

    .hero-card p {
      color: #6b7280;
      line-height: 1.5;
    }

    .modules {
      max-width: 1100px;
      margin: 24px auto 26px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 18px;
    }

    .module-card {
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 14px;
      padding: 20px;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.04);
    }

    .module-card h3 {
      margin-top: 0;
      margin-bottom: 10px;
      color: #1f2937;
    }

    .module-card p {
      color: #6b7280;
      line-height: 1.5;
      min-height: 48px;
    }

    .module-card a {
      color: #117864;
      font-weight: 600;
      text-decoration: none;
    }

    .module-card a:hover {
      text-decoration: underline;
    }

    .footer-info {
      max-width: 1100px;
      margin: 10px auto 40px;
      padding: 18px 24px;
      text-align: center;
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 14px;
      color: #4b5563;
      font-size: 15px;
    }

    .footer-info p {
      margin: 4px 0;
    }

    @media (max-width: 800px) {
      .hero {
        grid-template-columns: 1fr;
        padding: 26px;
      }

      h1 {
        font-size: 32px;
      }
    }
  `]
})
export class HomeComponent {}