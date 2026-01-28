import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../data.service';

@Component({
  selector: 'app-table-route',
  templateUrl: './table-route.component.html',
  styleUrls: ['./table-route.component.scss']
})
export class TableRouteComponent implements OnInit {
  users: any[] = [];

  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.dataService.getUsers().subscribe((data: any[]) => {
      this.users = data;
    });
  }

  onDeleteUser(user: any) {
    this.dataService.deleteUser(user.id).subscribe(() => {
        this.users = this.users.filter(u => u !== user);
    }, (error: any) => {
        console.error('Error deleting user:', error);
    });
}
}
