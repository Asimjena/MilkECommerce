namespace ECommerceAPI.Models
{
    public class Product
    {
        public int SerialNo { get; set; }
        public int ProductId { get; set; }

        public string ProductName { get; set; }

        public string Description { get; set; }

        public decimal Price { get; set; }

        public int Stock { get; set; }

        public int CategoryId { get; set; }

        public string? ImageUrl { get; set; }
    }
}
