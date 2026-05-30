using ECommerceAPI.DTOs;
using ECommerceAPI.Models;

namespace ECommerceAPI.Interfaces
{
    public interface IAuthRepository
    {
        Task<bool> RegisterUser(User user);
        Task<User> GetUserByEmail(string email);
        Task<int> GetUserCount();
    }
}
