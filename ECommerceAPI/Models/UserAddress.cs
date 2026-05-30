namespace ECommerceAPI.Models
{
    public class UserAddress
    {
        public int AddressId { get; set; }

        public int UserId { get; set; }

        public string FullName { get; set; }

        public string Mobile { get; set; }

        public string City { get; set; }

        public string Pincode { get; set; }

        public string FullAddress { get; set; }

        public bool IsDefault { get; set; }

        public DateTime CreatedDate { get; set; }
    }
}
