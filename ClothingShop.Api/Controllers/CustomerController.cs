using ClothingShop.Api.Data;
using ClothingShop.Api.DTOs;
using ClothingShop.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ClothingShop.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CustomersController : ControllerBase
{
    private readonly AppDbContext _context;
    public CustomersController(AppDbContext context) => _context = context;

    private static CustomerDto ToDto(Customer c) =>
        new(c.Id, c.FullName, c.Email, c.Phone, c.City);

    [HttpGet]
    public async Task<List<CustomerDto>> GetAll()
    {
        var customers = await _context.Customers.OrderBy(c => c.FullName).ToListAsync();
        return customers.Select(ToDto).ToList();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CustomerDto>> GetById(int id)
    {
        var customer = await _context.Customers.FindAsync(id);
        if (customer == null) return NotFound();
        return ToDto(customer);
    }

    [HttpPost]
    public async Task<ActionResult<CustomerDto>> Create(CreateCustomerDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.FullName) || string.IsNullOrWhiteSpace(dto.Email)
            || string.IsNullOrWhiteSpace(dto.Phone) || string.IsNullOrWhiteSpace(dto.City))
            return BadRequest("Full name, email, phone and city are required.");

        var email = dto.Email.Trim().ToLower();
        var existing = await _context.Customers.FirstOrDefaultAsync(c => c.Email == email);
        if (existing != null) return ToDto(existing);

        var customer = new Customer
        {
            FullName = dto.FullName.Trim(),
            Email = email,
            Phone = dto.Phone.Trim(),
            City = dto.City.Trim()
        };

        _context.Customers.Add(customer);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = customer.Id }, ToDto(customer));
    }
}