using Angular_Crud.Server.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Angular_Crud.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private AppDbContext db;
        public ProductController(AppDbContext _db)
        {
            this.db = _db;
        }
        [HttpGet]
        public async Task<IEnumerable<Product>> GetProducts()
        {
            return await db.Products.Include(x => x.Details).ToListAsync();
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetProduct(int id)
        {
            var product = await db.Products
                                  .Include(x => x.Details)
                                  .SingleOrDefaultAsync(x => x.Id == id);

            if (product == null)
                return NotFound();

            return Ok(product);
        }
        [HttpPost]
        public async Task<IActionResult> CreateProduct([FromBody] Product product)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            db.Products.Add(product);
            await db.SaveChangesAsync();
            return Ok(product);
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            var product = await db.Products.FindAsync(id);
            if (product == null)
                return NotFound();

            db.Products.Remove(product);
            await db.SaveChangesAsync();
            return Ok(new { message = "Product deleted successfully" });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateProduct(int id, [FromBody] Product updatedProduct)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var existingProduct = await db.Products
                                          .Include(x => x.Details)
                                          .SingleOrDefaultAsync(x => x.Id == id);

            if (existingProduct == null)
                return NotFound();

           
            existingProduct.Name = updatedProduct.Name;
            existingProduct.Price = updatedProduct.Price;
            existingProduct.Delivery = updatedProduct.Delivery;
            existingProduct.IsAvailable = updatedProduct.IsAvailable;

            
            db.Details.RemoveRange(existingProduct.Details);

            
            foreach (var detail in updatedProduct.Details)
            {
                detail.ProductId = existingProduct.Id;
            }

            
            existingProduct.Details = updatedProduct.Details;

            await db.SaveChangesAsync();

            return Ok(existingProduct);
        }


    }
}
