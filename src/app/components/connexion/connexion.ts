import { Component } from '@angular/core';
import { User } from '../../models/user';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-connexion',
  imports: [FormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  user :User = {
    id:1, firstName:'', lastName:'', email:'', password:''
  }
  connecter(){
    console.log('connecté')
  }

}
