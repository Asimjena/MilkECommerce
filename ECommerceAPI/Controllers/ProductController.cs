using ECommerceAPI.DTOs;
using ECommerceAPI.Interfaces;
using ECommerceAPI.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ECommerceAPI.Controllers
{
   
    [ApiController]
    [Route("api/[controller]")]
    public class ProductController : ControllerBase
    {
        private readonly IProductRepository _repository;
        public ProductController(IProductRepository repository)
        {
            _repository = repository;
        }


        [HttpGet]
        public async Task<IActionResult> GetProducts()
        {
            var result = await _repository.GetProducts();

            return Ok(result);
        }

        //[HttpPost]
        //public async Task<IActionResult> AddProduct(Product product)
        //{
        //    await _repository.AddProduct(product);

        //    return Ok();
        //}
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> AddProduct([FromForm] Product product, IFormFile ? image)
        {
            if (image != null)
            {
                // Folder path
                var folderPath = Path.Combine(
                Directory.GetCurrentDirectory(),
                "wwwroot/images"
                 );
                // Create folder if not exists
                if (!Directory.Exists(folderPath))
                {
                    Directory.CreateDirectory(folderPath);
                }
                // Unique image name
                var fileName = Guid.NewGuid().ToString()
                               + Path.GetExtension(image.FileName);
                // Full path
                var filePath = Path.Combine(folderPath, fileName);
                // Save image
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await image.CopyToAsync(stream);
                }
                // Save image path in DB
                product.ImageUrl = "images/" + fileName;
            }
            // Save product
            await _repository.AddProduct(product);

            return Ok();
        }

        //[HttpPut("{id}")]
        //public async Task<IActionResult> UpdateProduct(int id, Product product)
        //{
        //    if (id != product.ProductId)
        //    {
        //        return BadRequest();
        //    }
        //    await _repository.UpdateProduct(product);

        //    return Ok();
        //}
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateProduct(
      int id,
      [FromForm] ProductUploadDto dto)
        {
            var product = await _repository.GetProductById(id);

            if (product == null)
            {
                return NotFound();
            }

            product.ProductName = dto.ProductName;
            product.Description = dto.Description;
            product.Price = dto.Price;
            product.Stock = dto.Stock;
            product.CategoryId = dto.CategoryId;

            // image upload
            if (dto.Image != null)
            {
                var folderPath = Path.Combine(
                    Directory.GetCurrentDirectory(),
                    "wwwroot/images"
                );

                if (!Directory.Exists(folderPath))
                {
                    Directory.CreateDirectory(folderPath);
                }

                var fileName = Guid.NewGuid().ToString()
                               + Path.GetExtension(dto.Image.FileName);

                var filePath = Path.Combine(folderPath, fileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await dto.Image.CopyToAsync(stream);
                }

                product.ImageUrl = "images/" + fileName;
            }

            await _repository.UpdateProduct(product);

            return Ok(product);
        }
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            await _repository.DeleteProduct(id);

            return Ok();
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetProductById(int id)
        {
            var product =await _repository.GetProductById(id);

            if (product == null)
                return NotFound();

            return Ok(product);
        }
        [HttpGet("count")]
        public async Task<IActionResult> GetProductCount()
        {
            var count = await _repository.GetProductCount();

            return Ok(count);
        }
    }
}
