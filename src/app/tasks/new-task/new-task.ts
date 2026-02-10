import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type NewTaskModel } from './new-task.model';
import { TasksService } from '../tasks.service';
@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Input({ required: true }) userId!: string;
  @Output() close = new EventEmitter<void>();
  @Output() add = new EventEmitter<NewTaskModel>();
  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';
  private  tasksService= inject(TasksService)
  //signal
  // enteredTitle = signal('');
  // enteredSummary = signal('');
  // enteredDate = signal('');
  onCancel() {
    this.close.emit()
  }

  onSubmit() {
    this.tasksService.addTask({
      date: this.enteredDate,
      summary: this.enteredDate,
      title: this.enteredTitle,
    }, this.userId);

     this.close.emit()

  }
}
