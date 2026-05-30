using ECommerceAPI.Models;
namespace ECommerceAPI.Interfaces
{
    public interface IAddressRepository
    {
        // GET ALL ADDRESSES OF USER
        Task<IEnumerable<UserAddress>>
            GetUserAddresses(int userId);

        // GET SINGLE ADDRESS
        Task<UserAddress>
            GetAddressById(int addressId);

        // SAVE NEW ADDRESS
        Task<int>
            SaveAddress(UserAddress model);

        // UPDATE ADDRESS
        Task<int>
            UpdateAddress(UserAddress model);

        // DELETE ADDRESS
        Task<int>
            DeleteAddress(int addressId);
    }
}
