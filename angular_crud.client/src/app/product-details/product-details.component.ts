import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../service/product-service.service';
import { Product } from '../models/db-models';

@Component({
  selector: 'app-product-details',
  standalone:false,
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {

  product: Product = { id: 0, name: '', price: 0, isAvailable: false, details: [] };
  loading = true;
  error = '';

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const id = +this.route.snapshot.params['id']; // get id from route
    this.productService.getProductById(id).subscribe({
      next: res => {
        this.product = res;
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.error = 'Failed to load product details';
        this.loading = false;
      }
    });
  }

}
