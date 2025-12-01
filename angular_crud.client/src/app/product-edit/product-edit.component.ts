
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../service/product-service.service';
import { Product, Details } from '../models/db-models';

@Component({
  selector: 'app-product-edit',
  standalone: false,
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit {

  product: Product = { name: '', price: 0, isAvailable: true, details: [] };
  loading = true;
  error = '';
  success = '';

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const id = +this.route.snapshot.params['id']; // get ID from URL
    this.productService.getProductById(id).subscribe({
      next: res => {
        this.product = res;
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.error = 'Failed to load product';
        this.loading = false;
      }
    });
  }


  addDetail() {
    this.product.details.push({ name: '' });
  }

 
  removeDetail(index: number) {
    this.product.details.splice(index, 1);
  }

  
  updateProduct() {
    if (!this.product.id) {
      this.error = 'Product ID is missing';
      return;
    }

    
    this.product.details.forEach(d => d.productId = this.product.id);

    this.productService.updateProduct(this.product).subscribe({
      next: res => {
        this.success = 'Product updated successfully!';
        setTimeout(() => this.router.navigate(['/']), 1000);
      },
      error: err => {
        console.error('Update error:', err);
        this.error = 'Failed to update product. Check console.';
      }
    });
  }
}
