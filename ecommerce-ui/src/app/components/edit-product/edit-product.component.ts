import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit-product.component.html',
  styleUrls: ['./edit-product.component.css']
})
export class EditProductComponent implements OnInit {

 product: any = {
  productId: 0,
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
  private route: ActivatedRoute,
  private router: Router,
  private cd: ChangeDetectorRef
) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.getProductById(id).subscribe({

      next: (res: any) => {

        console.log(res);

        this.product = res;

        // FORCE ANGULAR REFRESH
        this.cd.detectChanges();

      },

      error: (err) => {
        console.log(err);
      }

    });

  }
  updateProduct(editForm: any) {
     if (editForm.invalid) {
    return;
  }
    const formData = new FormData();

  formData.append('ProductId', this.product.productId);
  formData.append('ProductName', this.product.productName);
  formData.append('Description', this.product.description);
  formData.append('Price', this.product.price);
  formData.append('Stock', this.product.stock);
  formData.append('CategoryId', this.product.categoryId);

  if (this.selectedFile) {
    formData.append('Image', this.selectedFile);
  }
  console.log("UPDATE DATA:", this.product);
  this.service.updateProduct(this.product.productId,formData)
    .subscribe({

      next: (res) => {
         console.log(res);
        alert('Product Updated Successfully');

        this.router.navigate(['/products']);

      },

      error: (err) => {

         console.log("UPDATE ERROR:", err);

        alert('Update Failed');

      }

    });

}

}