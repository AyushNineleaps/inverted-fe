import { Component, OnInit, HostListener } from '@angular/core';
import { SideNavService } from '../../services/side-nav/side-nav.service';
import {
  trigger,
  state,
  style,
  transition,
  animate
} from '@angular/animations';
import { Location } from "@angular/common";
import { Router } from "@angular/router";

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss'],
  animations: [
    trigger('hamburguerX', [
      state('hamburguer', style({})),
      state(
        'topX',
        style({
          transform: 'rotate(45deg)',
          transformOrigin: 'left',
          margin: '6px'
        })
      ),
      state(
        'hide',
        style({
          opacity: 0
        })
      ),
      state(
        'bottomX',
        style({
          transform: 'rotate(-45deg)',
          transformOrigin: 'left',
          margin: '6px'
        })
      ),
      transition('* => *', [animate('0.2s')])
    ])
  ]
})
export class NavBarComponent implements OnInit {
  public isHamburguer = true;
  public innerWidth;
  route:string;
  routeArray:string[];
  constructor(private sideNav: SideNavService, private location:Location, private router:Router) 
  {
    router.events.subscribe(val => {
      if (location.path() != "") {
        this.route = location.path();
      } else {
        this.route = "Home";
      }
      this.routeArray= this.route.split("/");
      this.routeArray[0] = "Home"
      // console.log(this.routeArray);
      
     
    });
  }

  ngOnInit() {}

  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.innerWidth = event.target.innerWidth;
  }

  onClick() {
    this.sideNav.toggle();
    if (this.innerWidth <= 1000) {
      this.isHamburguer = this.isHamburguer;
    } else {
      this.isHamburguer = !this.isHamburguer;
    }
  }

  // For refernce of api calls
  //   this.apiService.getPassCode(param).pipe(takeUntil(this.unsubscribe)).subscribe((data: HttpResponse<string>) => {
  //   this.passCode = data.body;
  // }, error => {
  //   this.errorHandler.handleError(error);
  // });
  // To destroy component
  // ngOnDestroy() {
  //   this.unsubscribe.next();
  //   this.unsubscribe.complete();
  // }
}
