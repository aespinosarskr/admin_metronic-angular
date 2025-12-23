import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss']
})
export class UsersListComponent implements OnInit {
  

  formGroup: FormGroup;
  searchGroup: FormGroup;
  isLoading$: any;

  filterGroup: string = 'usersList';
  roles: any[] = [];
  constructor() { }

  ngOnInit(): void {
  }

}
