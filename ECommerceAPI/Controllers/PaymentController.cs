using ECommerceAPI.DTOs;
using Microsoft.AspNetCore.Mvc;
using Razorpay.Api;
using System.Security.Cryptography;
using System.Text;

namespace ECommerceAPI.Controllers
{
    [ApiController]

    [Route("api/payment")]

    public class PaymentController
        : ControllerBase
    {
        private readonly IConfiguration
            _config;

        public PaymentController(
            IConfiguration config
        )
        {
            _config = config;
        }

        [HttpPost("create-order")]
        public IActionResult CreateOrder([FromBody] PaymentRequest request)
        {
            var key = _config["Razorpay:Key"];
            var secret = _config["Razorpay:Secret"];

            RazorpayClient client =
                new RazorpayClient(key, secret);

            Dictionary<string, object> options = new();

            // Convert Rupees to Paise
            options.Add("amount", request.Amount * 100);

            options.Add("currency", "INR");
            options.Add("receipt", $"Receipt_{DateTime.Now.Ticks}");

            var order = client.Order.Create(options);

            return Ok(new
            {
                id = order["id"].ToString(),
                amount = Convert.ToInt32(order["amount"]),
                currency = order["currency"].ToString()
            });
        }
        [HttpPost("verify")]
        public IActionResult VerifyPayment([FromBody] dynamic paymentData)
        {
            try
            {
                string paymentId = paymentData.razorpay_payment_id;
                string orderId = paymentData.razorpay_order_id;
                string signature = paymentData.razorpay_signature;

                string keySecret = _config["Razorpay:Secret"];  

                string text = orderId + "|" + paymentId;

                string generatedSignature = CreateSignature(text, keySecret);

                if (generatedSignature == signature)
                {
                    return Ok(new
                    {
                        message = "Payment Verified Successfully"
                    });
                }

                return BadRequest(new
                {
                    message = "Invalid Signature"
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
        private string CreateSignature(string text, string secret)
        {
            var encoding = new UTF8Encoding();

            byte[] keyBytes = encoding.GetBytes(secret);
            byte[] messageBytes = encoding.GetBytes(text);

            using var hmac = new HMACSHA256(keyBytes);

            byte[] hash = hmac.ComputeHash(messageBytes);

            return BitConverter.ToString(hash)
                .Replace("-", "")
                .ToLower();
        }
    }
}