using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace Angular_Crud.Server.Models
{
    public class Product
    {
        public int Id { get; set; }
        public required string Name { get; set; }
        public decimal Price { get; set; }
        public DateOnly? Delivery { get; set; }
        public bool IsAvailable { get; set; } = true;
        public virtual ICollection<Details> Details { get; set; } = new List<Details>();
    }
    public class Details
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        [JsonIgnore]
        public int ProductId { get; set; }
        [JsonIgnore]
        [ForeignKey(nameof(ProductId))]
        public Product? Product { get; set; }
    }

    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }
        public DbSet<Product> Products { get; set; } = null!;
        public DbSet<Details> Details { get; set; } = null!;
    }
}
