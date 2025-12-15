import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { LoginCredentials, LoginService } from '../../services/login.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatButtonModule, MatInputModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  formBuilder = inject(FormBuilder);
  routeur = inject(Router);
  souscription: Subscription | null = null;
  invalidCredentials: boolean = false;
  
  loginFormGroup = this.formBuilder.group({
    username: ["",[Validators.required]],
    password: ["", [Validators.required]]
  });

  loginService = inject(LoginService);
  loginCredential: LoginCredentials = {username: "", password: ""};

  login():void{

    this.loginCredential.username = this.loginFormGroup.get('username')?.value ?? "";
    this.loginCredential.password = this.loginFormGroup.get('password')?.value ?? "";

    this.souscription = this.loginService.login(this.loginFormGroup.value as LoginCredentials).subscribe({
       
      next: result => {this.routeur.navigate(["/home"]);},
      error: error =>{this.invalidCredentials = true}
       
    });
  } 

  ngOnInit(): void{
    this.loginService.user.set(null);
  }
  
  ngOnDestroy():void{

    this.souscription?.unsubscribe();
    
  }
      
      // if(resultat == null || resultat == undefined)
        // {
        //     this.invalidCredentials = true;
        // }
        // else
        // {
        //   this.routeur.navigate(["/home"]);
        // }
        
}
