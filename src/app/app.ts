import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentApiService } from './services/student-api';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html'
})
export class App implements OnInit {

  students: any[] = [];

  constructor(private studentService: StudentApiService) {}

  ngOnInit(): void {
    this.studentService.getStudents().subscribe((data: any) => {
      console.log(data);   // 👈 thêm dòng này để kiểm tra
      this.students = data;
    });
  }
}