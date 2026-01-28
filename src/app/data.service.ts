import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from './entities/interfaces/user.interface';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private users: User[] = [
    { id: 1, name: 'Халк', strength: 9, abilities: ['Сила'], level: 4 },
    { id: 2, name: 'Бэтмен', strength: 2, abilities: ['Интеллект'], level: 2 },
    { id: 3, name: 'Человек-паук', strength: 4, abilities: ['Паучье чутье'], level: 9 }
  ];
  private abilities: string[] = ['Паучье чутье', 'Невидимость','Ловкость', 'Сила', 'Интеллект'];

  constructor() { }

  getUsers(): Observable<User[]> {
    return of(this.users);
  }

  addUser(user: User): Observable<void> {
    const newUser = { ...user, id: this.getNextUserId() };
    this.users.push(newUser);
    return of(undefined);
  }

  addAbility(ability: string): void {
    if (!this.abilities.includes(ability)) {
        this.abilities.push(ability);
        console.log('Добавлена способность:', ability);
    } else {
        console.log('Способность уже есть:', ability);
    }
    console.log('Способности после добавления:', this.abilities);
  }

  private getNextUserId(): number {
    return this.users.length > 0 ? Math.max(...this.users.map(user => user.id)) + 1 : 1;
  }

  getAbilities(): Observable<string[]> {
    return of(this.abilities);
  }

  deleteUser(userId: number): Observable<void> {
    this.users = this.users.filter(user => user.id !== userId);
    return of(undefined);
  }
}
