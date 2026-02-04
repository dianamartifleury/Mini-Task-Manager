import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private apiUrl = 'http://localhost:3000/tasks';

  constructor(private http: HttpClient) {}

  getTasks() {
    return this.http.get<Task[]>(this.apiUrl);
  }

  addTask(title: string) {
    return this.http.post<Task>(this.apiUrl, { title });
  }

  updateTask(task: Task) {
    return this.http.put(
      `${this.apiUrl}/${task.id}`,
      { completed: task.completed }
    );
  }

  deleteTask(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
