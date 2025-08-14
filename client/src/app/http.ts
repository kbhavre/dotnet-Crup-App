import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IEmployee } from './interfaces/employee';

@Injectable({
  providedIn: 'root'
})
export class Http {
  apiUrl = "http://localhost:5162";

  httpReq = inject(HttpClient);

  constructor(){ }

  getAllEmployee(){
    return this.httpReq.get<IEmployee[]>(this.apiUrl+"/api/Employee");
  }
  
  createEmployee(employee: IEmployee){
    return this.httpReq.post(this.apiUrl + '/api/Employee', employee);
  }
  getEmployee(employeeId: number){
    return this.httpReq.get<IEmployee>(this.apiUrl + '/api/Employee/'+employeeId);
  }
  updateEmployee(employeeId: number, employee: IEmployee){
    return this.httpReq.put<IEmployee>(this.apiUrl + '/api/Employee/'+employeeId, employee);
  }
  deleteEmployee(employeeId: number){
    return this.httpReq.delete<IEmployee>(this.apiUrl + '/api/Employee/'+employeeId);
  }
}
