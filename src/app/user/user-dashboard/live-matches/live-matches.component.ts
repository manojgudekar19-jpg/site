import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-live-matches',
  templateUrl: './live-matches.component.html',
  styleUrls: ['./live-matches.component.css']
})
export class LiveMatchesComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  matches = [
    {
      name: 'INDIA Vs AUSTRELIA',
      matchNum: '4th T20I',
    },
    {
      name: 'Gerymany Vs Nigeria',
      matchNum: '4th T20I',
    },
    {
      name: 'Gerymany Vs Nigeria',
      matchNum: '4th T20I',
    }
  ]

}
