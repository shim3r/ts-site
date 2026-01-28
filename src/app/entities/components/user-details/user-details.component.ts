import { Component, Input } from '@angular/core';
import { DataService } from '../../../data.service';
import { User } from '../../interfaces/user.interface';

@Component({
    selector: 'app-user-details',
    templateUrl: './user-details.component.html',
    styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent {
  @Input() user: User = { id: 0, name: '', strength: 1, abilities: [], level: 1 };

    constructor(private dataService: DataService) {}

    onDeleteUser() {
        this.dataService.deleteUser(this.user.id).subscribe(() => {
            console.log('User deleted successfully');
        }, (error: any) => {
            console.error('Error deleting user:', error);
        });
    }
}
