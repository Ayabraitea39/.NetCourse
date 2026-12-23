using ClothingShop.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ClothingShop.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Customer> Customers => Set<Customer>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();

    public DbSet<User> Users => Set<User>();
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Product>()
            .Property(p => p.Price)
            .HasPrecision(18, 2);

        modelBuilder.Entity<OrderItem>()
            .Property(i => i.UnitPrice)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Customer>()
            .Property(c => c.Email)
            .HasMaxLength(256);

        modelBuilder.Entity<Customer>()
            .HasIndex(c => c.Email)
            .IsUnique();


        // Seed data goes here
        modelBuilder.Entity<Category>().HasData(
            new Category { Id = 1, Name = "T-Shirts" },
            new Category { Id = 2, Name = "Pants" },
            new Category { Id = 3, Name = "Jackets" }
        );

        modelBuilder.Entity<Product>().HasData(
            new Product { Id = 1, Name = "Classic T-Shirt", Description = "100% cotton", Price = 19.99m, Stock = 50, CategoryId = 1, ImageUrl = "/images/Men/white-tshirt.avif" },
            new Product { Id = 2, Name = "Slim Fit Jeans", Description = "Stretch denim", Price = 49.50m, Stock = 30, CategoryId = 2, ImageUrl = "/images/Men/blue-jeans.webp" },
            new Product { Id = 3, Name = "Winter Jacket", Description = "Warm and light", Price = 79.00m, Stock = 20, CategoryId = 3, ImageUrl = "/images/Men/leather-jacket.jpg" }
        );
        modelBuilder.Entity<User>()
    .Property(u => u.Role)
    .HasMaxLength(20);

        modelBuilder.Entity<User>()
        .Property(u => u.Email)
        .HasMaxLength(256);

        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();
    }


}