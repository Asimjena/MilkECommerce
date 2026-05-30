using Dapper;
using ECommerceAPI.Interfaces;
using ECommerceAPI.Models;
using Microsoft.Data.SqlClient;
using System.Data;

namespace ECommerceAPI.Repository
{
    public class AddressRepository:IAddressRepository
    {
        private readonly IConfiguration _configuration;

        public AddressRepository(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task<IEnumerable<UserAddress>>
            GetUserAddresses(int userId)
        {
            using (var connection =
                new SqlConnection(
                    _configuration.GetConnectionString("DefaultConnection")))
            {
                return await connection.QueryAsync<UserAddress>(
                    "sp_GetUserAddresses",
                    new { UserId = userId },
                    commandType: CommandType.StoredProcedure
                );
            }
        }
        public async Task<UserAddress>
    GetAddressById(int addressId)
        {
            using (var connection =
                new SqlConnection(
                    _configuration.GetConnectionString("DefaultConnection")))
            {
                return await connection.QueryFirstOrDefaultAsync<UserAddress>(
                    "sp_GetAddressById",
                    new { AddressId = addressId },
                    commandType: CommandType.StoredProcedure
                );
            }
        }
        public async Task<int>
    SaveAddress(UserAddress model)
        {
            using (var connection =
                new SqlConnection(
                    _configuration.GetConnectionString("DefaultConnection")))
            {
                var result = await connection.ExecuteAsync(
                    "sp_SaveAddress",
                    new
                    {
                        model.UserId,
                        model.FullName,
                        model.Mobile,
                        model.City,
                        model.Pincode,
                        model.FullAddress
                    },
                    commandType: CommandType.StoredProcedure
                );

                return result;
            }
        }
        public async Task<int>
    UpdateAddress(UserAddress model)
        {
            using (var connection =
                new SqlConnection(
                    _configuration.GetConnectionString("DefaultConnection")))
            {
                var result = await connection.ExecuteAsync(
                    "sp_UpdateAddress",
                    new
                    {
                        model.AddressId,
                        model.FullName,
                        model.Mobile,
                        model.City,
                        model.Pincode,
                        model.FullAddress
                    },
                    commandType: CommandType.StoredProcedure
                );

                return result;
            }
        }
        public async Task<int>
    DeleteAddress(int addressId)
        {
            using (var connection =
                new SqlConnection(
                    _configuration.GetConnectionString("DefaultConnection")))
            {
                var result = await connection.ExecuteAsync(
                    "sp_DeleteAddress",
                    new
                    {
                        AddressId = addressId
                    },
                    commandType: CommandType.StoredProcedure
                );

                return result;
            }
        }
    }
}
