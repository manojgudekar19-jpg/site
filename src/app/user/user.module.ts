import { NgModule } from "@angular/core";
import { UserRoutingModule } from "./user-routing.module";
import { UserDashboardComponent } from "./user-dashboard/user-dashboard.component";
import { DashboardComponent } from './user-dashboard/dashboard/dashboard.component';
import { SharedModule } from "../shared/shared.module";
import { LiveMatchesComponent } from './user-dashboard/live-matches/live-matches.component';
import { CommonModule } from "@angular/common";
import { RulesComponent } from './user-dashboard/rules/rules.component';
import { PasswordComponent } from './user-dashboard/password/password.component';
import { TournamentsComponent } from './user-dashboard/tournaments/tournaments.component';
import { NotFoundComponent } from "./user-dashboard/not-found/not-found.component";

@NgModule({
    declarations: [
        UserDashboardComponent,
        DashboardComponent,
        LiveMatchesComponent,
        RulesComponent,
        PasswordComponent,
        TournamentsComponent,
        NotFoundComponent
    ],
    imports: [UserRoutingModule, SharedModule, CommonModule],
    exports: [CommonModule]
})
export class UserModule { }