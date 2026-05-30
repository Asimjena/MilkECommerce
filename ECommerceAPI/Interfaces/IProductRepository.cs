
using ECommerceAPI.DTOs;
using ECommerceAPI.Models;

namespace ECommerceAPI.Interfaces
{
    public interface IProductRepository
    {
       Task<IEnumerable<Product>> GetProducts();
        Task<int> AddProduct(Product product);
        Task<int> UpdateProduct(Product product);
        Task<int> DeleteProduct(int productId);
        Task<Product> GetProductById(int productId);
        Task<int> GetProductCount();
    }
}
