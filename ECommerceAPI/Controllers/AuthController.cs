using ECommerceAPI.DTOs;
using ECommerceAPI.Interfaces;
using ECommerceAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.Extensions.Configuration;

namespace ECommerceAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IConfiguration _configuration;

        private readonly IAuthRepository _repo;
        public AuthController(
    IAuthRepository repo,
    IConfiguration configuration)
        {
            _repo = repo;

            _configuration = configuration;
        }

        // REGISTER
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto dto)
        {
            try
            {
                var existingUser =
                    await _repo.GetUserByEmail(dto.Email);

                if (existingUser != null)
                {
                    return BadRequest("Email already exists");
                }

                var user = new User
                {
                    FullName = dto.FullName,
                    Email = dto.Email,
                    Mobile = dto.Mobile,
                    RoleName = "User",

                    PasswordHash =
                        BCrypt.Net.BCrypt.HashPassword(dto.Password)
                };

                var result =
                    await _repo.RegisterUser(user);

                if (!result)
                {
                    return StatusCode(500,
                        "Registration failed");
                }

                return Ok(new
                {
                    message = "User Registered Successfully"
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.ToString());
            }
        }

        // LOGIN
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            try
            {
                var user =
                    await _repo.GetUserByEmail(dto.Email);

                if (user == null)
                {
                    return Unauthorized("Invalid Email");
                }

                bool isPasswordValid =
                    BCrypt.Net.BCrypt.Verify(
                        dto.Password,
                        user.PasswordHash
                    );
                if (!isPasswordValid)
                {
                    return Unauthorized("Invalid Password");
                }
                //if (dto.Password != "123456")
                //{
                //    return Unauthorized("Invalid Password");
                //}


                var claims = new[]
                    {
                    new Claim(
                        ClaimTypes.NameIdentifier,
                        user.UserId.ToString()
                    ),

                    new Claim(
                        ClaimTypes.Email,
                        user.Email
                    ),

                    new Claim(
                        ClaimTypes.Role,
                        user.RoleName
                    )
                };

                var key = new SymmetricSecurityKey(
                    Encoding.UTF8.GetBytes(
    _configuration["Jwt:Key"]
));

                var creds = new SigningCredentials(
                    key,
                    SecurityAlgorithms.HmacSha256
                );

                var token = new JwtSecurityToken(
        issuer:
    _configuration["Jwt:Issuer"],
    audience:
     _configuration["Jwt:Audience"],
     claims: claims,
     expires: DateTime.Now.AddDays(1),
     signingCredentials: creds
 );

                return Ok(new
                {
                    token = new JwtSecurityTokenHandler()
                        .WriteToken(token),

                    role = user.RoleName,

                    fullName = user.FullName,
                    userId = user.UserId
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.ToString());
            }
        }
        [HttpGet("count")]
        public async Task<IActionResult> GetUserCount()
        {
            var count = await _repo.GetUserCount();

            return Ok(count);
        }
    }
}
