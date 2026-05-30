using Dapper;
using ECommerceAPI.DTOs;
using ECommerceAPI.Interfaces;
using ECommerceAPI.Models;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using System.Data;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory.Database;
namespace ECommerceAPI.Repository
{
    public class OrderRepository : IOrderRepository
    {
        private readonly IConfiguration _configuration;

        public OrderRepository(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        private IDbConnection CreateConnection()
        {
            return new SqlConnection(_configuration.GetConnectionString("DefaultConnection"));
        }

        // =========================
        // PLACE ORDER
        // =========================
        public async Task<int> PlaceOrder(OrderDto dto)
        {
            using var connection = CreateConnection();

            connection.Open();
            using var transaction = connection.BeginTransaction();

            try
            {
                // 1. Insert Order (MASTER)
                var orderId = await connection.ExecuteScalarAsync<int>(
                    "sp_InsertOrder",
                    new
                    {
                        dto.Name,
                        dto.Mobile,
                        dto.City,
                        dto.Pincode,
                        dto.FullAddress,
                        dto.TotalAmount,
                        dto.UserId
                    },
                    transaction,
                    commandType: CommandType.StoredProcedure
                );

                // 2. Insert Order Items (DETAIL)
                foreach (var item in dto.Items)
                {
                    await connection.ExecuteAsync(
                        "sp_InsertOrderItems",
                        new
                        {
                            OrderId = orderId,
                            item.ProductId,
                            item.ProductName,
                            item.Quantity,
                            item.Price
                        },
                        transaction,
                        commandType: CommandType.StoredProcedure
                    );
                }

                transaction.Commit();

                return orderId;
            }
            catch
            {
                transaction.Rollback();
                throw;
            }
        }

        // =========================
        // GET ALL ORDERS
        // =========================
        public async Task<List<Order>> GetOrders()
        {
            using var connection = CreateConnection();

            var result = await connection.QueryAsync<Order>(
                "sp_GetOrders",
                commandType: CommandType.StoredProcedure
            );

            return result.ToList();
        }

        // =========================
        // GET ORDER BY ID
        // =========================
        public async Task<Order> GetOrderById(int id, int userId)
        {
            using var connection = CreateConnection();

            using var multi = await connection.QueryMultipleAsync(
                "sp_GetOrderById",
                new { OrderId = id, UserId = userId },
                commandType: CommandType.StoredProcedure
            );

            var order = await multi.ReadFirstOrDefaultAsync<Order>();
            if (order != null)
            {
                order.OrderItems = (await multi.ReadAsync<OrderItem>()).ToList();
            }

            return order;
        }
        public async Task UpdateOrderStatus(int orderId,
    string status)
        {
            using var connection = CreateConnection();

            var parameters = new DynamicParameters();

            parameters.Add("@OrderId", orderId);

            parameters.Add("@OrderStatus", status);

            await connection.ExecuteAsync(
                "SP_UpdateOrderStatus",
                parameters,
                commandType: CommandType.StoredProcedure
            );
        }
        public async Task<int> GetOrderCount()
        {
            using var connection = CreateConnection();

            return await connection.ExecuteScalarAsync<int>(
                "sp_GetOrderCount",
                commandType: CommandType.StoredProcedure
            );
        }
        public async Task<decimal> GetTotalRevenue()
        {
            using var connection = CreateConnection();

            return await connection.ExecuteScalarAsync<decimal>(
                "sp_GetTotalRevenue",
                commandType: CommandType.StoredProcedure
            );
        }
        public async Task<IEnumerable<Order>>
GetOrdersByUserId(int userId)
        {
            using var connection =
                CreateConnection();

            return await connection.QueryAsync<Order>(

                "sp_GetOrdersByUserId",

                new
                {
                    UserId = userId
                },

                commandType:
                CommandType.StoredProcedure
            );
        }
    }
}
