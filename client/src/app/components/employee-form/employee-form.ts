import { Component, inject } from '@angular/core';
import {MatInputModule} from '@angular/material/input'
import {MatButtonModule} from '@angular/material/button'
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Http } from '../../http';
import { IEmployee } from '../../interfaces/employee';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  imports: [
    MatInputModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm {
  formBuilder = inject(FormBuilder);
  httpService = inject(Http);
  router = inject(Router);
  route = inject(ActivatedRoute);

  employeeForm = this.formBuilder.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', []],
    age: [0, [Validators.required]],
    salary: [0, [Validators.required]],
  })

  employeeId!: number;
  isEdit = false;

  ngOnInit(){ 
    this.employeeId = this.route.snapshot.params['id'];
    if(this.employeeId){
      this.isEdit = true;
      this.httpService.getEmployee(this.employeeId).subscribe(res =>{
        console.log(res);
        this.employeeForm.patchValue(res);
        this.employeeForm.controls.email.disable(); //Email ko change nhi kar sakte (readonly kar diya hai)
      })
    }
  }


  save(){
    console.log(this.employeeForm.value);

    const employee: IEmployee ={
      name: this.employeeForm.value.name!,
      email: this.employeeForm.value.email!,
      phone: this.employeeForm.value.phone!,
      age: this.employeeForm.value.age!,
      salary: this.employeeForm.value.salary!,
    }

    if(this.isEdit){
      this.httpService.updateEmployee(this.employeeId, employee).subscribe(() =>{
        console.log("Form Updated successfully")
        this.router.navigateByUrl('/employee-list');
      })
    }
    else{
       this.httpService.createEmployee(employee).subscribe(() => {
      console.log("Form submitted successfully");
      this.router.navigateByUrl("/employee-list");
    })
    }
  
  }
}
