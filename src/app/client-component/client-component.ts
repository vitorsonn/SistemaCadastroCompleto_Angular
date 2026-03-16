import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Client } from '../client';

@Component({
  selector: 'app-client-component',
  standalone: false,
  templateUrl: './client-component.html',
  styleUrl: './client-component.css',
})
export class ClientComponent {

  formGroupClient: FormGroup;
  clients: Client[] = [];

  constructor(private formBuilder: FormBuilder) {
    this.formGroupClient = formBuilder.group({
      id: [''],
      name: [''],
      email: [''],
      phone: [''],
      city: [''],
      document: [''],
      birthDate: [''],
      gender: [''],
      maritalStatus: [''],
    });
  }

  save() {
    this.clients.push(this.formGroupClient.value);
    this.formGroupClient.reset();
  }

}
