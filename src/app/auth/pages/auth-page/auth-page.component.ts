import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

import Swal from 'sweetalert2';

@Component({
  selector: 'auth-page',
  imports: [ ReactiveFormsModule],
  templateUrl: './auth-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthPageComponent {

  private fb = inject(FormBuilder)
  private authService = inject(AuthService);
  private router = inject( Router )

  public myForm: FormGroup = this.fb.group({
    code: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(5)]],
  });

  onlogin() {
    const { code, password } = this.myForm.value;

    this.authService.login(code, password)
      .subscribe({
        next: () => this.router.navigateByUrl('/dashboard'),
        error: ( message ) => {
          Swal.fire('Error', `Code or password ${message}`, 'error')
        }
      })
  }

}
