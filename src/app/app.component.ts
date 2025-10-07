import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
onEdit(oldName: string) {
  this.targetMember = oldName;
  this.applicant = oldName;
}
  title2 = 'My App';
  counter = 1
  increment() {
    this.counter++;
  }
  members = [{
    name: 'Luffy'
  }, {
    name: 'Zoro'
  }];
  applicant = '';
  targetMember = '';
  addNewMember() {
    this.members.push({
      name: this.applicant
    });
    this.applicant = ''
  }
  editMember(oldName:string, newName:string) {
    const item = this.members.find((m) => m.name == oldName);
    if (item) {
      item.name = newName;
    }
  }
  deleteMember(name:string) {
    const index = this.members.findIndex((m) => m.name == name);
    if (index >= 0) {
      this.members.splice(index, 1);
    }
  }
}
