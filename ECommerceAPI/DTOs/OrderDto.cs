namespace ECommerceAPI.DTOs
{
    public class OrderDto
    {
        public string Name { get; set; }
        public string Mobile { get; set; }
        public string City { get; set; }
        public string Pincode { get; set; }
        public string FullAddress { get; set; }
        public int UserId { get; set; }
        public decimal TotalAmount { get; set; }

        public List<OrderItemDto> Items { get; set; }
    }
}
