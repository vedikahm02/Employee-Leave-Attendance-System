import {Injectable,inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
@Injectable({providedIn:'root'})
export class ApiService {
 private http=inject(HttpClient); private base='http://localhost:8080/api';
 list(r:string){return this.http.get<any[]>(`${this.base}/${r}`);}
 create(r:string,b:unknown){return this.http.post(`${this.base}/${r}`,b);}
 update(r:string,id:number,b:unknown){return this.http.put(`${this.base}/${r}/${id}`,b);}
 remove(r:string,id:number){return this.http.delete<void>(`${this.base}/${r}/${id}`);}
 approveLeave(id: number) {
  return this.http.put<any>(
    `${this.base}/leave-requests/${id}/approve`, {}
  );
}

rejectLeave(id: number) {
  return this.http.put<any>(
    `${this.base}/leave-requests/${id}/reject`, {}
  );
}
}
