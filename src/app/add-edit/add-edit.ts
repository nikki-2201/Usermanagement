import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-edit.html',
  styleUrls: ['./add-edit.css']
})
export class AddEditComponent {

  user = {
    name: '',
    email: '',
    phone: '',
    role: '',
    status: 'Active'
  };

  index: number | null = null;

  constructor(private router: Router, private route: ActivatedRoute) {

    const id = this.route.snapshot.params['id'];

    if (id !== undefined) {
      this.index = +id;

      const users = JSON.parse(localStorage.getItem('users') || '[]');

      if (users[this.index]) {
        this.user = users[this.index];
      }
    }
  }

  save(form: any) {

    if (form.invalid) {
      return;
    }

    let users = JSON.parse(localStorage.getItem('users') || '[]');

    if (this.index !== null) {
      users[this.index] = this.user;   // Update
    } else {
      users.push(this.user);          // Add
    }

    localStorage.setItem('users', JSON.stringify(users));

    this.router.navigate(['/']);
  }

}
