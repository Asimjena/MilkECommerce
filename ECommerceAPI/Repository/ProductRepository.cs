using Dapper;
using ECommerceAPI.DTOs;
using ECommerceAPI.Interfaces;
using ECommerceAPI.Models;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using System.Data;

namespace ECommerceAPI.Repository
{
    public class ProductRepository:IProductRepository
    {
        private readonly IConfiguration _configuration;

        public ProductRepository(IConfiguration configuration)
        {
            _configuration = configuration;
        }
        private IDbConnection Connection
        {
            get
            {
                return new SqlConnection(_configuration.GetConnectionString("DefaultConnection"));
            }
        }

        public async Task<IEnumerable<Product>> GetProducts()
        {
            using var connection = Connection;
                return await connection.QueryAsync<Product>(
                    "sp_GetProducts",
                    commandType: CommandType.StoredProcedure);
                    
        }

        public async Task<int> AddProduct(Product product)
        {
            using var connection = Connection;

            var parameters = new
            {
                product.ProductName,
                product.Description,
                product.Price,
                product.Stock,
                product.CategoryId,
                product.ImageUrl
            };

            return await connection.ExecuteAsync(
                "sp_AddProduct",
                parameters,
                commandType: CommandType.StoredProcedure);
        }

        public async Task<int> UpdateProduct(Product product)
        {
            using var connection = Connection;

            return await connection.ExecuteAsync(
                "sp_UpdateProduct",
                new
                {
                    product.ProductId,
                    product.ProductName,
                    product.Description,
                    product.Price,
                    product.Stock,
                    product.CategoryId,
                    product.ImageUrl

                },
                commandType: CommandType.StoredProcedure);
        }

        public async Task<int> DeleteProduct(int productId)
        {
            using var connection = Connection;

            return await connection.ExecuteAsync(
                "sp_DeleteProduct",
                new { ProductId = productId },
                commandType: CommandType.StoredProcedure);
        }

        public async Task<Product> GetProductById(int id)   
        {
            using var connection = Connection;

            return await connection.QueryFirstOrDefaultAsync<Product>(
                "sp_GetProductById",
                new { ProductId = id },
                commandType: CommandType.StoredProcedure
            );
        }
        public async Task<int> GetProductCount()
        {
            using var connection = Connection;

            return await connection.ExecuteScalarAsync<int>(
                "sp_GetProductCount",
                commandType: CommandType.StoredProcedure
            );
        }
    }
}
