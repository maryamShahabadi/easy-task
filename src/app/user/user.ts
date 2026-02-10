import { Component, computed, EventEmitter, input, Input, Output, output, signal } from '@angular/core';

import { DUMMY_USERS } from '../dummy-users';

import { type UserModel } from './user.model';
import { Card } from '../shared/card/card';

// const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  standalone: true,
  imports:[Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  //signal
  // selectedUser = signal(DUMMY_USERS[randomIndex]);
  // imagePath = computed(() => 'assets/images/users/' + this.selectedUser().avatar)

  // onSelectUser() {
  //   const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
  //   this.selectedUser.set(DUMMY_USERS[randomIndex]);
  // }

  // select = output<string>();
  // avatar = input<string>();
  // name = input.required<string>();
  // imagePath=computed(()=>{
  //   return 'assets/images/users/'+this.avatar()
  // })

  @Input({ required: true }) user!: UserModel;
  @Input({ required: true }) selected!: boolean;
  @Output() select = new EventEmitter();

  get imagePath() {
    return 'assets/images/users/' + this.user.avatar;
  }

  onSelectUser() {
    this.select.emit(this.user.id)

  }



}
