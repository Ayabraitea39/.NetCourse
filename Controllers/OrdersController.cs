using ClothingShop.Api.Data;
using ClothingShop.Api.DTOs;
using ClothingShop.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ClothingShop.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _context;
    public OrdersController(AppDbContext context) => _context = context;

    private static OrderDto ToDto(Order o) => new(
        o.Id, o.OrderDate, o.CustomerId, o.Customer?.FullName ?? "",
        o.Items.Sum(i => i.UnitPrice * i.Quantity),
        o.Items.Select(i => new OrderItemDto(
            i.ProductId, i.Product?.Name ?? "", i.Quantity, i.UnitPrice)).ToList());

    private IQueryable<Order> OrdersWithDetails() => _context.Orders
        .Include(o => o.Customer)
        .Include(o => o.Items).ThenInclude(i => i.Product);

    [HttpGet]
    public async Task<List<OrderDto>> GetAll()
    {
        var orders = await OrdersWithDetails().OrderByDescending(o => o.OrderDate).ToListAsync();
        return orders.Select(ToDto).ToList();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<OrderDto>> GetById(int id)
    {
        var order = await OrdersWithDetails().FirstOrDefaultAsync(o => o.Id == id);
        if (order == null) return NotFound();
        return ToDto(order);
    }

    [HttpPost]
    public async Task<ActionResult<OrderDto>> Create(CreateOrderDto dto)
    {
        if (dto.Items == null || dto.Items.Count == 0)
            return BadRequest("An order needs at least one item.");

        if (dto.Items.Any(i => i.Quantity <= 0))
            return BadRequest("Quantities must be greater than zero.");

        if (!await _context.Customers.AnyAsync(c => c.Id == dto.CustomerId))
            return BadRequest("Customer does not exist.");

        var lines = dto.Items
            .GroupBy(i => i.ProductId)
            .Select(g => new { ProductId = g.Key, Quantity = g.Sum(x => x.Quantity) })
            .ToList();

        var ids = lines.Select(l => l.ProductId).ToList();
        var products = await _context.Products
            .Where(p => ids.Contains(p.Id))
            .ToDictionaryAsync(p => p.Id);

        var order = new Order { CustomerId = dto.CustomerId };

        foreach (var line in lines)
        {
            if (!products.TryGetValue(line.ProductId, out var product))
                return BadRequest($"Product {line.ProductId} does not exist.");

            if (product.Stock < line.Quantity)
                return BadRequest($"Not enough stock for '{product.Name}'. Available: {product.Stock}.");

            product.Stock -= line.Quantity;

            order.Items.Add(new OrderItem
            {
                ProductId = product.Id,
                Quantity = line.Quantity,
                UnitPrice = product.Price
            });
        }

        _context.Orders.Add(order);
        await _context.SaveChangesAsync();

        var saved = await OrdersWithDetails().FirstAsync(o => o.Id == order.Id);
        return CreatedAtAction(nameof(GetById), new { id = order.Id }, ToDto(saved));
    }
}