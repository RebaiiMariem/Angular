import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ServicesComponent } from './pages/services/services.component';
import { ContactComponent } from './pages/contact/contact.component';
import { CareerComponent } from './pages/career/career.component';
import { ApplyComponent } from './pages/apply/apply.component';
import { NewsletterFormComponent } from './pages/newsletter-form/newsletter-form.component';
import { AdminLoginComponent } from './admin/admin-login/admin-login.component';
import { AdminWidgetsComponent } from './admin/admin-widgets/admin-widgets.component';
import { AdminNewsletterComponent } from './admin/admin-newsletter/admin-newsletter.component';
import { AdminCareersComponent } from './admin/admin-careers/admin-careers.component';
import { AdminContactRequestsComponent } from './admin/admin-contact-requests/admin-contact-requests.component';
import { AdminUsersComponent } from './admin/admin-users/admin-users.component';

export const routes: Routes = [
  // Public routes
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'home',
    component: HomeComponent
  },
  {
    path: 'services',
    component: ServicesComponent
  },
  {
    path: 'contact',
    component: ContactComponent
  },
  {
    path: 'career',
    component: CareerComponent
  },
  {
    path: 'apply',
    component: ApplyComponent
  },
  {
    path: 'newsletter-form',
    component: NewsletterFormComponent
  },
  // Admin routes
  {
    path: 'admin/login',
    component: AdminLoginComponent
  },
  {
    path: 'admin/widgets',
    component: AdminWidgetsComponent
  },
  {
    path: 'admin/newsletter',
    component: AdminNewsletterComponent
  },
  {
    path: 'admin/careers',
    component: AdminCareersComponent
  },
  {
    path: 'admin/contact-requests',
    component: AdminContactRequestsComponent
  },
  {
    path: 'admin/users',
    component: AdminUsersComponent
  }
];
