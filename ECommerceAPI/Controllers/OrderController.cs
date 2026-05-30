using ECommerceAPI.DTOs;
using ECommerceAPI.Interfaces;
using ECommerceAPI.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Security.Claims;

namespace ECommerceAPI.Controllers
{
   
    [ApiController]
    [Route("api/[controller]")]
    public class OrderController : ControllerBase
    {
        private readonly IOrderRepository _repository;

        public OrderController(IOrderRepository repository)
        {
            _repository = repository;
        }

        [Authorize]
        [HttpPost("place")]
        public async Task<IActionResult> PlaceOrder([FromBody] OrderDto dto)
        {
            try
            {
                // GET LOGGED-IN USER ID

                var userId = int.Parse(

                    User.FindFirst(
                        ClaimTypes.NameIdentifier
                    )!.Value
                );
                // ASSIGN USER ID

                dto.UserId = userId;
                // SAVE ORDER

                var orderId = await _repository.PlaceOrder(dto);

                return Ok(new
                {
                    message = "Order placed successfully",
                    orderId
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new
                {
                    message = ex.Message
                });
            }
        }

        //[HttpGet]
        //public async Task<IActionResult> GetOrders()
        //{
        //    return Ok(await _repository.GetOrders());
        //}
        [Authorize(Roles = "Admin")]

        [HttpGet("admin/all")]

        public async Task<IActionResult> GetAllOrders()
        {
            var orders =
                await _repository.GetOrders();

            return Ok(orders);
        }

        [HttpGet]

        public async Task<IActionResult> GetOrders()
        {
            // GET LOGGED-IN USER ID

            var userId = int.Parse(

                User.FindFirst(
                    ClaimTypes.NameIdentifier
                )!.Value
            );

            // GET ONLY THIS USER ORDERS

            var orders =
                await _repository
                .GetOrdersByUserId(userId);

            return Ok(orders);
        }

        [Authorize]
        [HttpGet("{id}")]
        public async Task<IActionResult> GetOrderById(int id)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
            var order = await _repository.GetOrderById(id,userId);

            if (order == null)
                return NotFound();

            return Ok(order);
        }
        [HttpPut("status/{id}")]
        public async Task<IActionResult> UpdateStatus(int id,
         [FromBody] string status)
        {
            await _repository.UpdateOrderStatus(id, status);

            return Ok(new
            {
                message = "Status Updated Successfully"
            });
        }
        [HttpGet("count")]
        public async Task<IActionResult> GetOrderCount()
        {
            var count = await _repository.GetOrderCount();

            return Ok(count);
        }
        [HttpGet("revenue")]
        public async Task<IActionResult> GetTotalRevenue()
        {
            var revenue = await _repository.GetTotalRevenue();

            return Ok(revenue);
        }
    }
}
