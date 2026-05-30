import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';



@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {

  product: any = {
    productName: '',
    description: '',
    price: 0,
    stock: 0,
    categoryId: 1,
    imageUrl: ''
  };
  selectedFile: File | null = null;
  imagePreview: any = null;
    onFileSelected(event: any) {

    this.selectedFile = event.target.files[0];

    if (this.selectedFile) {

      const reader = new FileReader();

      reader.onload = () => {
        this.imagePreview = reader.result;
      };

      reader.readAsDataURL(this.selectedFile);
    }
  }
  constructor(
    private service: ProductService,
    private router: Router
  ) {}

  saveProduct(productForm: any) {
      productForm.form.markAllAsTouched();
   if (productForm.invalid) {
     return;
     }
      const formData = new FormData();

  formData.append('productName', this.product.productName);
  formData.append('description', this.product.description);
  formData.append('price', this.product.price);
  formData.append('stock', this.product.stock);
  formData.append('categoryId', this.product.categoryId);

  // image
  if (this.selectedFile) {
    formData.append('image', this.selectedFile);
  }
    this.service.addProduct(formData).subscribe({
      next: (res) => {

        // console.log('Product Saved:', res);

         alert('Product Added Successfully');

        // reset form
       productForm.resetForm({
        categoryId: 1
      });

        // go back to product list
        this.router.navigate(['/products']);

      },
      error: (err) => {
        //console.log('Error:', err);
        //  alert('Something went wrong while saving product');
        console.log("FULL ERROR:", err);

  console.log("ERROR BODY:", err.error);

  alert(JSON.stringify(err.error));

      }
    });

  }
}