using Dapper;
using Microsoft.Data.SqlClient;
using System.Data;
using ECommerceAPI.DTOs;
using ECommerceAPI.Models;
using ECommerceAPI.Interfaces;
using BCrypt.Net;

namespace ECommerceAPI.Repository
{
    public class AuthRepository : IAuthRepository
    {
        private readonly IConfiguration _config;

        public AuthRepository(IConfiguration config)
        {
            _config = config;
        }

        private SqlConnection Connection =>
            new SqlConnection(_config.GetConnectionString("DefaultConnection"));

        public async Task<bool> RegisterUser(User user)
        {
            using (var conn = Connection)
            {
                var cmd = new SqlCommand("sp_RegisterUser", conn);
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@FullName", user.FullName);
                cmd.Parameters.AddWithValue("@Email", user.Email);
                cmd.Parameters.AddWithValue("@PasswordHash", user.PasswordHash);
                cmd.Parameters.AddWithValue("@RoleName", user.RoleName);
                cmd.Parameters.AddWithValue("@Mobile", user.Mobile);

                await conn.OpenAsync();
                return await cmd.ExecuteNonQueryAsync() > 0;
            }
        }

        public async Task<User> GetUserByEmail(string email)
        {
            using (var conn = Connection)
            {
                var cmd = new SqlCommand("sp_GetUserByEmail", conn);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@Email", email);

                await conn.OpenAsync();

                using (var reader = await cmd.ExecuteReaderAsync())
                {
                    if (await reader.ReadAsync())
                    {
                        return new User
                        {
                            UserId = Convert.ToInt32(reader["UserId"]),
                            FullName = reader["FullName"].ToString(),
                            Email = reader["Email"].ToString(),
                            PasswordHash = reader["PasswordHash"].ToString(),
                            RoleName = reader["RoleName"].ToString(),
                            Mobile = reader["Mobile"].ToString()
                        };
                    }
                }
            }

            return null;
        }
        public async Task<int> GetUserCount()
        {
            using var connection = Connection;

            return await connection.ExecuteScalarAsync<int>(
                "sp_GetUserCount",
                commandType: CommandType.StoredProcedure
            );
        }
    }
}
