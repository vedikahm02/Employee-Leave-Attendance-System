import {Component} from '@angular/core';
import {RouterLink,RouterOutlet,RouterLinkActive} from '@angular/router';
@Component({selector:'app-root',standalone:true,imports:[RouterLink,RouterOutlet,RouterLinkActive],template:`
<div class="shell"><aside class="sidebar"><div class="brand"><span class="brand-mark">PD</span><div><b>PeopleDesk</b><small>HR Administration</small></div></div>
<p class="nav-label">WORKSPACE</p><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">▦ &nbsp; Dashboard</a>
<p class="nav-label">MANAGEMENT</p><a routerLink="/departments" routerLinkActive="active">▤ &nbsp; Departments</a>
<a routerLink="/employees" routerLinkActive="active">♙ &nbsp; Employees</a><a routerLink="/leave-types" routerLinkActive="active">◷ &nbsp; Leave Types</a>
<a routerLink="/leave-requests" routerLinkActive="active">▣ &nbsp; Leave Requests</a><a routerLink="/attendance" routerLinkActive="active">▦ &nbsp; Attendance</a></aside>
<main class="main"><header class="topbar"><div><span class="eyebrow">EMPLOYEE MANAGEMENT</span><h1>Employee Leave & Attendance</h1></div><div class="avatar">HR</div></header>
<router-outlet/><footer>Employee Leave and Attendance Administration System · Local development</footer></main></div>`})
export class AppComponent {}
