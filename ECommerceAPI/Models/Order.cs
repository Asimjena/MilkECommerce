using ECommerceAPI.DTOs;

namespace ECommerceAPI.Models
{
    public class Order
    {
        public int OrderId { get; set; }
        public string? Name { get; set; }
        public string? Mobile { get; set; }
        public string? City { get; set; }
        public string? Pincode { get; set; }
        public string? FullAddress { get; set; }

        public decimal TotalAmount { get; set; }
        public DateTime OrderDate { get; set; }
        public string? OrderStatus { get; set; }
        public int UserId { get; set; }
        public List<OrderItem> OrderItems { get; set; }
        public List<OrderItemDto> Items { get; set; }
    }
}
