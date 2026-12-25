import {Component,OnInit,inject} from '@angular/core';
import {ApiService} from './api.service';
@Component({selector:'app-dashboard',standalone:true,template:`
<section class="welcome"><div><p class="eyebrow">OVERVIEW</p><h2>Welcome to your HR workspace</h2><p class="muted">Manage people, leave and daily attendance in one place.</p></div><span class="date-pill">{{today}}</span></section>
<section class="stats"><article class="stat"><span class="stat-icon blue">♙</span><p>Total employees</p><strong>{{employeeCount}}</strong><small>Employee records</small></article>
<article class="stat"><span class="stat-icon violet">▤</span><p>Departments</p><strong>{{departmentCount}}</strong><small>Departments</small></article>
<article class="stat"><span class="stat-icon amber">◷</span><p>Pending leaves</p><strong>{{pendingCount}}</strong><small>Awaiting review</small></article>
<article class="stat"><span class="stat-icon green">✓</span><p>Attendance records</p><strong>{{attendanceCount}}</strong><small>Saved records</small></article></section>
<section class="panel"><h3>Getting started</h3><p class="muted">Choose a module from the left navigation to manage records.</p>
<div class="quick-grid"><div><b>01 · Departments</b><p>Create and maintain departments.</p></div><div><b>02 · Employees</b><p>Maintain employee details and department mapping.</p></div><div><b>03 · Leave</b><p>Record requests and update statuses.</p></div><div><b>04 · Attendance</b><p>Maintain attendance by employee and date.</p></div></div>
<p class="notice" [class.error]="error">{{error || 'Dashboard counts are loaded from the Spring Boot REST API.'}}</p></section>`})
export class DashboardComponent implements OnInit {
 private api=inject(ApiService);employeeCount=0;departmentCount=0;pendingCount=0;attendanceCount=0;error='';today=new Date().toLocaleDateString();
 ngOnInit(){this.api.list('employees').subscribe({next:v=>this.employeeCount=v.length,error:()=>this.fail()});
 this.api.list('departments').subscribe({next:v=>this.departmentCount=v.length,error:()=>this.fail()});
 this.api.list('leave-requests').subscribe({next:v=>this.pendingCount=v.filter(x=>x.status==='PENDING').length,error:()=>this.fail()});
 this.api.list('attendance').subscribe({next:v=>this.attendanceCount=v.length,error:()=>this.fail()});}
 private fail(){this.error='Could not load data. Check MySQL and Spring Boot are running.';}
}
