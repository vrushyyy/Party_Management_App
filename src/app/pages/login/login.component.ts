import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  showLogin: any;
  selectedParty: any;
  
  constructor(private auth: AuthService, private router: Router, private toastr: ToastrService) { }

  onLogin() {
    this.auth.login(this.username, this.password).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        this.toastr.success('Login Successful 🎉', 'Success');
        this.router.navigate(['/party']);
      },

      error: (err) => alert('Login Failed!')
    });
  }
}
