namespace ClothingShop.Api.DTOs;

public record CategoryDto(int Id, string Name);

public record ProductDto(int Id, string Name, string? Description,
    decimal Price, int Stock, string? ImageUrl, int CategoryId, string CategoryName);

public record CustomerDto(int Id, string FullName, string Email, string Phone, string City);
public record CreateCustomerDto(string FullName, string Email, string Phone, string City);

public record OrderLineDto(int ProductId, int Quantity);
public record CreateOrderDto(int CustomerId, List<OrderLineDto> Items);
public record OrderItemDto(int ProductId, string ProductName, int Quantity, decimal UnitPrice);
public record OrderDto(int Id, DateTime OrderDate, int CustomerId, string CustomerName,
    decimal Total, List<OrderItemDto> Items);

public record RegisterDto(string FullName, string Email, string Password);
public record LoginDto(string Email, string Password);
public record AuthResponseDto(string Token, int Id, string FullName, string Email, string Role);