using ECommerceAPI.DTOs;
using ECommerceAPI.Models;

namespace ECommerceAPI.Interfaces
{
    public interface IOrderRepository
    {
        Task<int> PlaceOrder(OrderDto dto);

        Task<List<Order>> GetOrders();

        Task<Order> GetOrderById(int id, int userId);
        Task UpdateOrderStatus(int orderId, string status);
        Task<int> GetOrderCount();
        Task<decimal> GetTotalRevenue();
        Task<IEnumerable<Order>> GetOrdersByUserId(int userId);
    }
}
