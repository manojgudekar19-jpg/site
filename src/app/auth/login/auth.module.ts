import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { LoginComponent } from "./login.component";
import { AuthRoutingModule } from "./auth-routing.module";

@NgModule({
    declarations: [LoginComponent],
    imports: [FormsModule, AuthRoutingModule],
    exports: [FormsModule, LoginComponent]
})
export class AuthModule { }