import {Component,OnInit,inject} from '@angular/core';
import {CommonModule} from '@angular/common';import {FormsModule} from '@angular/forms';
import {ActivatedRoute} from '@angular/router';import {ApiService} from './api.service';
@Component({
  selector: 'app-records',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page-intro">
      <div>
        <p class="eyebrow">DATA MANAGEMENT</p>
        <h2>{{title}}</h2>
        <p class="muted">Records retrieved from the Spring Boot API.</p>
      </div>
      <button class="primary" (click)="beginCreate()">+ Add record</button>
    </section>

    <section class="panel" *ngIf="showForm">
      <h3>{{editingId !== null ? 'Edit' : 'New'}} {{singular}}</h3>
      <p class="muted">Related record IDs must already exist.</p>

     <div class="form-grid">
  <label *ngFor="let f of fields">
    <span>{{f.label}}</span>

    <ng-container *ngIf="resource === 'leave-requests' && f.key === 'employeeId'; else checkLeaveType">
      <select [(ngModel)]="form[f.key]" [name]="f.key" required>
        <option value="">Select employee</option>
        <option *ngFor="let emp of employees" [ngValue]="emp.employeeId">
          {{emp.employeeCode}} - {{emp.firstName}} {{emp.lastName}}
        </option>
      </select>
    </ng-container>

    <ng-template #checkLeaveType>
      <ng-container *ngIf="resource === 'leave-requests' && f.key === 'leaveTypeId'; else normalInput">
        <select [(ngModel)]="form[f.key]" [name]="f.key" required>
          <option value="">Select leave type</option>
          <option *ngFor="let lt of leaveTypes" [ngValue]="lt.leaveTypeId">
            {{lt.leaveCode}} - {{lt.leaveName}}
          </option>
        </select>
      </ng-container>
    </ng-template>

    <ng-template #normalInput>
      <input
        [(ngModel)]="form[f.key]"
        [name]="f.key"
        [type]="f.key === 'email' ? 'email' : (f.key.toLowerCase().includes('date') ? 'date' : 'text')"
        [placeholder]="f.label"
        [required]="isRequired(f.key)"
        [pattern]="f.key === 'email' ? '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$' : '.*'">
    </ng-template>
  </label>
</div>

      <div class="actions">
        <button class="primary" (click)="save()">
          {{editingId !== null ? 'Update record' : 'Save record'}}
        </button>
        <button class="secondary" (click)="cancelEdit()">Cancel</button>
      </div>
    </section>

    <p class="notice" *ngIf="message">{{message}}</p>

    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>{{title}} list</h3>
          <p class="muted">{{rows.length}} record(s)</p>
        </div>
        <button class="secondary" (click)="load()">↻ Refresh</button>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th *ngFor="let c of columns">{{c}}</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let row of rows">
              <td *ngFor="let c of columns">{{display(row,c)}}</td>
              <td>
  <button class="text-button" (click)="edit(row)">Edit</button>
  <button class="text-button" (click)="remove(row)">Delete / deactivate</button>

  <button
    *ngIf="resource === 'leave-requests' && row.status === 'PENDING'"
    class="text-button"
    (click)="approve(row)">
    Approve
  </button>

  <button
    *ngIf="resource === 'leave-requests' && row.status === 'PENDING'"
    class="text-button"
    (click)="reject(row)">
    Reject
  </button>
</td>
            </tr>
            <tr *ngIf="!rows.length">
              <td [attr.colspan]="columns.length + 1" class="empty">
                No records found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <p class="notice" [class.error]="error">{{error}}</p>
  `
})
export class RecordsComponent implements OnInit {
 private route=inject(ActivatedRoute);private api=inject(ApiService);resource: string = '';;title='Records';singular='record';rows:any[]=[];columns:string[]=[];fields:any[]=[];showForm=false;form:Record<string,any>={};message='';error='';editingId:number|null=null;
 employees: any[] = [];
 leaveTypes: any[] = [];
 ngOnInit(){
  this.route.paramMap.subscribe(p=>{
    this.resource=p.get('resource')||'';
    this.configure();
    this.load();

    if(this.resource === 'leave-requests'){
      this.loadDropdowns();
    }
  });
}
 configure(){const m:any={
 departments:{title:'Departments',singular:'department',columns:['departmentId','departmentCode','departmentName','location','active'],fields:[['departmentCode','Department code'],['departmentName','Department name'],['location','Location']]},
 employees:{title:'Employees',singular:'employee',columns:['employeeId','employeeCode','firstName','lastName','email','designation','status'],fields:[['employeeCode','Employee code'],['firstName','First name'],['lastName','Last name'],['email','Email'],['phone','Phone'],['designation','Designation'],['joiningDate','Joining date YYYY-MM-DD'],['departmentId','Department ID']]},
 'leave-types':{title:'Leave Types',singular:'leave type',columns:['leaveTypeId','leaveCode','leaveName','annualQuota','active'],fields:[['leaveCode','Leave code'],['leaveName','Leave name'],['annualQuota','Annual quota'],['description','Description']]},
 'leave-requests':{title:'Leave Requests',singular:'leave request',columns:['leaveRequestId','employee.employeeId','leaveType.leaveTypeId','fromDate','toDate','totalDays','status'],fields:[['employeeId','Employee ID'],['leaveTypeId','Leave type ID'],['fromDate','From date YYYY-MM-DD'],['toDate','To date YYYY-MM-DD'],['totalDays','Total days'],['reason','Reason']]},
 attendance:{title:'Attendance',singular:'attendance record',columns:['attendanceId','employee.employeeId','attendanceDate','checkIn','checkOut','attendanceStatus'],fields:[['employeeId','Employee ID'],['attendanceDate','Date YYYY-MM-DD'],['checkIn','Check-in HH:mm:ss'],['checkOut','Check-out HH:mm:ss'],['attendanceStatus','Status'],['remarks','Remarks']]}}
 const x=m[this.resource];if(!x){this.title='Unknown resource';return;}this.title=x.title;this.singular=x.singular;this.columns=x.columns;this.fields=x.fields.map((a:any)=>({key:a[0],label:a[1]}));
console.log('Configured fields:', this.fields);}
 load(){this.error='';this.api.list(this.resource).subscribe({next:v=>this.rows=v,error:()=>this.error='Unable to load. Check backend and database.'});}
 display(row:any,key:string){if(key==='employee.employeeId')return row.employee?.employeeId??'—';if(key==='leaveType.leaveTypeId')return row.leaveType?.leaveTypeId??'—';return key.split('.').reduce((v,k)=>v?.[k],row)??'—';}
 edit(row:any) {
  const ids:any = {
    departments:'departmentId',
    employees:'employeeId',
    'leave-types':'leaveTypeId',
    'leave-requests':'leaveRequestId',
    attendance:'attendanceId'
  };

  this.editingId = Number(row[ids[this.resource]]);
  this.form = {};

  for (const f of this.fields) {
    let value = row[f.key];

    if (f.key === 'departmentId') value = row.department?.departmentId;
    if (f.key === 'employeeId') value = row.employee?.employeeId;
    if (f.key === 'leaveTypeId') value = row.leaveType?.leaveTypeId;

    this.form[f.key] = value ?? '';
  }

  this.message = '';
  this.showForm = true;
}
beginCreate() {
  this.editingId = null;
  this.form = {};
  this.message = '';
  this.error = '';
  this.showForm = true;
}
cancelEdit() {
  this.showForm = false;
  this.editingId = null;
  this.form = {};
  this.message = '';
}
 save() {
  if (this.resource === 'employees') {
  const requiredFields = [
    'employeeCode',
    'firstName',
    'lastName',
    'email',
    'designation',
    'joiningDate',
    'departmentId'
  ];

  for (const key of requiredFields) {
    if (!this.form[key] || !String(this.form[key]).trim()) {
      this.message = 'Please fill in all required fields.';
      return;
    }
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(this.form['email'])) {
    this.message = 'Please enter a valid email address.';
    return;
  }
}
if (this.resource === 'departments') {
  const requiredFields = [
    'departmentCode',
    'departmentName',
    'location'
  ];

  for (const key of requiredFields) {
    if (!this.form[key] || !String(this.form[key]).trim()) {
      this.message = 'Please fill in all required department fields.';
      return;
    }
  }
}
if (this.resource === 'leave-types') {
  const requiredFields = [
    'leaveCode',
    'leaveName',
    'annualQuota'
  ];

  for (const key of requiredFields) {
    if (
      this.form[key] === undefined ||
      this.form[key] === null ||
      String(this.form[key]).trim() === ''
    ) {
      this.message = 'Please fill in all required leave type fields.';
      return;
    }
  }

  if (Number(this.form.annualQuota) <= 0) {
    this.message = 'Annual quota must be greater than zero.';
    return;
  }
}
  const p: any = {};
  if (this.resource === 'leave-requests') {
  if (this.form.fromDate > this.form.toDate) {
    this.message = 'From date cannot be later than To date.';
    return;
  }

  if (Number(this.form.totalDays) <= 0) {
    this.message = 'Total days must be greater than zero.';
    return;
  }
}

if (this.resource === 'attendance') {
  const requiredFields = [
    'employeeId',
    'attendanceDate',
    'checkIn',
    'checkOut',
    'attendanceStatus'
  ];

  for (const key of requiredFields) {
    if (!this.form[key] || !String(this.form[key]).trim()) {
      this.message = 'Please fill in all required attendance fields.';
      return;
    }
  }
}
  for (const [k, v] of Object.entries(this.form)) {
    if (v !== '' && v !== undefined) {
      if (k === 'departmentId') {
        p.department = { departmentId: Number(v) };
      } else if (k === 'employeeId') {
        p.employee = { employeeId: Number(v) };
      } else if (k === 'leaveTypeId') {
        p.leaveType = { leaveTypeId: Number(v) };
      } else if (['annualQuota', 'totalDays'].includes(k)) {
        p[k] = Number(v);
      } else {
        p[k] = v;
      }
    }
  }

  if (['departments', 'leave-types'].includes(this.resource)) {
    p.active = true;
  }

  if (this.resource === 'employees') {
    p.status = 'ACTIVE';
  }

  if (this.resource === 'leave-requests') {
    p.status = 'PENDING';
  }

  const request = this.editingId !== null
    ? this.api.update(this.resource, this.editingId, p)
    : this.api.create(this.resource, p);

  request.subscribe({
    next: () => {
      this.message = this.editingId !== null
        ? 'Updated successfully.'
        : 'Saved successfully.';

      this.form = {};
      this.editingId = null;
      this.showForm = false;
      this.load();
    },
    error: () => {
      this.message = 'Save failed. Check required fields and backend response.';
    }
  });
}
 remove(row:any){const ids:any={departments:'departmentId',employees:'employeeId','leave-types':'leaveTypeId','leave-requests':'leaveRequestId',attendance:'attendanceId'};
 if(!confirm('Continue? Employee is deactivated and leave request is cancelled.'))return;
 this.api.remove(this.resource,row[ids[this.resource]]).subscribe({next:()=>this.load(),error:()=>this.error='Operation failed. Check record relationships.'});}
approve(row: any) {
  const id = Number(row.leaveRequestId);

  this.api.approveLeave(id).subscribe({
    next: () => {
      this.message = 'Leave request approved successfully.';
      this.load();
    },
    error: () => {
      this.error = 'Failed to approve leave request.';
    }
  });
}

reject(row: any) {
  const id = Number(row.leaveRequestId);

  this.api.rejectLeave(id).subscribe({
    next: () => {
      this.message = 'Leave request rejected successfully.';
      this.load();
    },
    error: () => {
      this.error = 'Failed to reject leave request.';
    }
  });
}
isRequired(key: string): boolean {
  const optionalFields = ['phone', 'description', 'remarks'];

  return !optionalFields.includes(key);
}
loadDropdowns(){
  this.api.list('employees').subscribe({
    next: v => {
  this.employees = v;
  console.log('Employees loaded:', v);
},
    error: () => this.error = 'Unable to load employees.'
  });

  this.api.list('leave-types').subscribe({
    next: v => {
  this.leaveTypes = v;
  console.log('Leave types loaded:', v);
},
    error: () => this.error = 'Unable to load leave types.'
  });
}
}
