import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';

import {type TaskModel} from './task.model';
import { Card } from '../../shared/card/card';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-task',
  standalone: true,
  imports:[Card,DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({ required: true }) task!: TaskModel;
  @Output() complete = new EventEmitter<string>();

  private tasksService=inject(TasksService);

  onCompleteTask(){
    this.tasksService.removeTask(this.task.id)
  }
}
