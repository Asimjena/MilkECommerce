import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.css']
})
export class OrderDetailsComponent implements OnInit {

  order: any;

  loading = true;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
     private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    console.log("ORDER ID:", id);
 // GET TOKEN

  const token =
    localStorage.getItem('token');
      // HEADERS

  const headers = {

    Authorization:
    `Bearer ${token}`

  };
   this.http.get(

  `https://localhost:7212/api/order/${id}`,

  { headers }

)
    // this.http.get(`http://10.18.57.218/api/order/${id}`)
      .subscribe({

        next: (res: any) => {

          console.log("ORDER DETAILS:", res);

          this.order = res;

          this.loading = false;
this.cd.detectChanges();
        },

        error: (err) => {

          console.log("API ERROR:", err);

          this.loading = false;

        }

      });

  }

}