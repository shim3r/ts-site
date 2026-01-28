import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../data.service';
import { User } from '../../interfaces/user.interface';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
    user: User = {
        id: 0,
        name: '',
        strength: 1,
        abilities: [],
        level: 1
    };

    allUsers: User[] = [];
    newAbility: string = '';
    availableAbilities: string[] = [];
    users: User[] = [];
    searchTerm: string = '';
    expandedUserId: number | null = null;
    minLevel: number | null = null;
    maxLevel: number | null = null;
    selectedAbilities: string[] = [];
    selectedSort: string = 'По возрастанию';

sortOptions: string[] = ['По возрастанию', 'По убыванию'];

    constructor(private dataService: DataService) {}

    ngOnInit(): void {
        this.loadAvailableAbilities();
        this.loadUsers();
    }

    loadAvailableAbilities(): void {
        this.dataService.getAbilities().subscribe(abilities => {
            this.availableAbilities = abilities;
        });
    }

    loadUsers() {
        this.dataService.getUsers().subscribe(users => {
            this.allUsers = users;
            this.users = users;
            this.applyFilters();
        });
    }

    onSearch() {
        this.applyFilters();
    }

    applySort() {
      if (this.selectedSort === 'По возрастанию') {
          this.users.sort((a, b) => a.level - b.level);
      } else if (this.selectedSort === 'По убыванию') {
          this.users.sort((a, b) => b.level - a.level);
      }
  }

  applyFilters() {
   this.applySearchFilter();
  this.applyLevelFilter();
  this.applyAbilityFilter();
  this.applySort();
  }
    applySearchFilter() {
        if (!this.searchTerm.trim()) {
            this.users = this.allUsers;
        } else {
            this.users = this.allUsers.filter(user => user.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
        }
    }

    applyLevelFilter() {
        if (this.minLevel != null && this.maxLevel != null) {
            this.users = this.users.filter(user => {
                return user.level != null && this.minLevel != null && this.maxLevel != null && user.level >= this.minLevel && user.level <= this.maxLevel;
            });
        }
    }

    applyAbilityFilter() {
      if (this.selectedAbilities.length > 0) {
          this.users = this.users.filter(user => {
              return this.selectedAbilities.every(ability => user.abilities.includes(ability));
          });
      }
  }


    onSubmit() {
        if (!this.isFormValid()) {
            return;
        }
        this.dataService.addUser(this.user).subscribe(() => {
            console.log('Пользователь добавлен');
            this.user = {
                id: 0,
                name: '',
                strength: 1,
                abilities: [],
                level: 1
            };
            this.loadUsers();
        }, error => {
            console.error('Ошибка добавления пользователя:', error);
        });
    }

    onAddAbility() {
        const abilityPattern = /^[A-Za-zА-Яа-яЁё\s]+$/;
        if (this.newAbility && abilityPattern.test(this.newAbility.trim())) {
            if (!this.availableAbilities.includes(this.newAbility.trim())) {
                this.dataService.addAbility(this.newAbility.trim());
            }
            this.newAbility = '';
        }
    }


    onDeleteUser(userId: number) {
        this.dataService.deleteUser(userId).subscribe(() => {
            console.log('Пользователь удалён');
            this.loadUsers();
        }, error => {
            console.error('Ошибка удаления пользователя:', error);
        });
    }

    isAbilityValid(): boolean {
        const abilityPattern = /^[A-Za-zА-Яа-яЁё\s]+$/;
        return !!this.newAbility && abilityPattern.test(this.newAbility.trim()) && !this.availableAbilities.includes(this.newAbility.trim());
      }


    isFormValid(): boolean {
      const namePattern = /^[A-Za-zА-Яа-яЁё\s]+$/;
      return namePattern.test(this.user.name.trim()) &&
          this.user.strength >= 0 &&
          this.user.level >= 0 &&
          this.user.abilities.length > 0;
  }

    toggleAccordion(userId: number): void {
        this.expandedUserId = this.expandedUserId === userId ? null : userId;
    }

    isAccordionExpanded(userId: number): boolean {
        return this.expandedUserId === userId;
    }
}
