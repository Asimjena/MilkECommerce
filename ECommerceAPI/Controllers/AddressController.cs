using ECommerceAPI.Interfaces;
using ECommerceAPI.Models;
using Microsoft.AspNetCore.Mvc;

[Route("api/[controller]")]
[ApiController]
public class AddressController : ControllerBase
{
    private readonly IAddressRepository _addressRepository;

    public AddressController(IAddressRepository addressRepository)
    {
        _addressRepository = addressRepository;
    }

    // GET USER ADDRESSES
    [HttpGet("{userId}")]
    public async Task<IActionResult> GetAddresses(int userId)
    {
        var result =
            await _addressRepository.GetUserAddresses(userId);

        return Ok(result);
    }

    // SAVE ADDRESS
    [HttpPost]
    public async Task<IActionResult> SaveAddress(UserAddress model)
    {
        await _addressRepository.SaveAddress(model);

        return Ok(new
        {
            message = "Address Saved Successfully"
        });
    }

}