import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { LoginFormComponent } from './components/login-form/login-form.component';
import { AppRoute, AuthFormType } from '../../core/constants/const';
import { RegistrationFormComponents } from './components/registration-form/registration-form.components';
import { ActivatedRoute } from '@angular/router';
import { isInternalUrl } from '../../core/utils/url.utils';

@Component({
  selector: 'app-login',
  imports: [HeaderComponent, FooterComponent, LoginFormComponent, RegistrationFormComponents],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent implements OnInit {
  private activeRoute = inject(ActivatedRoute);

  protected formMode = signal<AuthFormType>(AuthFormType.Login);
  protected url = signal<string | AppRoute>(AppRoute.MAIN);

  protected setFormMode(newMode: AuthFormType): void {
    this.formMode.set(newMode);
  }

  protected readonly AuthFormType = AuthFormType;

  ngOnInit(): void {
    const returnUrl = this.activeRoute.snapshot.queryParamMap.get('returnUrl');
    if (returnUrl !== null && isInternalUrl(returnUrl)) {
      this.url.set(returnUrl);
    }
  }
}
