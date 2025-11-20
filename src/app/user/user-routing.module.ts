import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { UserDashboardComponent } from "./user-dashboard/user-dashboard.component";
import { DashboardComponent } from "./user-dashboard/dashboard/dashboard.component";
import { LiveMatchesComponent } from "./user-dashboard/live-matches/live-matches.component";
import { RulesComponent } from "./user-dashboard/rules/rules.component";
import { PasswordComponent } from "./user-dashboard/password/password.component";
import { TournamentsComponent } from "./user-dashboard/tournaments/tournaments.component";
import { NotFoundComponent } from "./user-dashboard/not-found/not-found.component";

const routes: Routes = [
    {
        path: '', component: UserDashboardComponent, children: [
            { path: 'dashboard', component: DashboardComponent },
            { path: 'matches', component: LiveMatchesComponent },
            { path: 'rules', component: RulesComponent },
            { path: 'password', component: PasswordComponent },
            { path: 'tournaments', component: TournamentsComponent },
            { path: 'not-found', component: NotFoundComponent },
            { path: '**', redirectTo: 'not-found' }
        ]
    }
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class UserRoutingModule { }