import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {

  products: any[] = [];
  searchText: string = ''; 
  selectedImage: string = '';
  isLoading: boolean = true;
  constructor(
    private service: ProductService,
    private router: Router,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
      const role = localStorage.getItem('role');

  if (role !== 'Admin') {

    this.router.navigate(['/store']);

    return;

  }
this.loadProducts();
  }
   loadProducts() {
     this.isLoading = true;
    this.service.getProducts()
      .subscribe({
        next: (result: any) => {

          console.log(result);

          this.products = result;
           
          this.isLoading = false;
          this.cd.detectChanges();

        },
           error: (err) => {

        console.log(err);

        this.isLoading = false;

      }
      });
    }
      showImage(imageUrl: string) {

    this.selectedImage =imageUrl
      ? 'https://localhost:7212/' + imageUrl
      : 'https://localhost:7212/images/blank.jpg';

    const modal =
      new (window as any).bootstrap.Modal(
        document.getElementById('imageModal')
      );

    modal.show();
  }
      get filteredProducts() {
    return this.products.filter(p =>
      p.productName.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
      editProduct(id: number) {
    this.router.navigate(['/edit-product', id]);
  }
  deleteProduct(id: number) {

    if (confirm('Are you sure you want to delete this product?')) {

      this.service.deleteProduct(id).subscribe({
        next: () => {
          alert('Product Deleted Successfully');
          this.loadProducts(); // refresh list
        }
      });

    }

  }
}