import {Component, inject } from '@angular/core';
import { IEmployee } from '../../interfaces/employee';
import { Http } from '../../http';
import {MatTableModule} from '@angular/material/table';
import {MatButtonModule} from '@angular/material/button'
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  standalone:true,
  imports: [
    RouterLink,
    CommonModule,
    MatTableModule,
    MatButtonModule,
  ],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  employeeList: IEmployee[] = [];
  router = inject(Router);

  // Service ko yaha is variable me inject karwa liya
  httpService = inject(Http);

  displayedColumns: string[] = ['id', 'name', 'email', 'phone', 'age', 'salary', 'action'];


  ngOnInit() {
    this.getEmployeeFromServer();
  }

  getEmployeeFromServer(){
    this.httpService.getAllEmployee().subscribe({
      next: (res) => {
        this.employeeList = res;
          // this.cdr.detectChanges();
        

        console.log(res);
      },
      error: (err) => {
        console.error('Error fetching employees:', err);
      }
    });
  }

  edit(id: number){
    console.log(id);
    this.router.navigateByUrl("/employee/"+id)
  }

delete(id: number) {
  this.httpService.deleteEmployee(id).subscribe({
    next: () => {
      console.log("Employee deleted successfully");
      this.getEmployeeFromServer();
    },
    error: (err) => {
      console.error("Error deleting employee:", err);
    }
  });
}
}
