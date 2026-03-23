using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartInventory.Data;
using SmartInventory.Models;

[Route("api/[controller]")]

[ApiController]
[Authorize]
public class UsersController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public UsersController(ApplicationDbContext context)
    {
        _context = context;
    }

    [Authorize(Roles = "Admin")]
    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var users = await _context.Users.ToListAsync();
        return Ok(users);
    }
    [Authorize(Roles = "Admin")]

    [HttpGet("{id}")]
    public async Task<IActionResult> GetUser(int id)
    {
        var user = await _context.Users.FindAsync(id);
        if (user == null)
            return NotFound();

        return Ok(user);
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<ActionResult<Users>> Create([FromBody] UsersCreateDTO dto)
    {
        var user = new Users
        {
            Name = dto.Name,
            Email = dto.Email,
            Password = BCrypt.Net.BCrypt.HashPassword(dto.Password), // Consider hashing
            Role = string.IsNullOrEmpty(dto.Role) ? "User" : dto.Role
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetUser), new { id = user.Id }, user);
    }
    [Authorize(Roles = "Admin")]

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateUser(int id, [FromBody] UsersCreateDTO dto)
    {
        var user = await _context.Users.FindAsync(id);
        if (user == null)
            return NotFound();

        // Update user properties
        user.Name = dto.Name;
        user.Email = dto.Email;
        user.Password = BCrypt.Net.BCrypt.HashPassword(dto.Password);// Consider hashing before saving
        user.Role = dto.Role;

        await _context.SaveChangesAsync();

        return NoContent(); // 204 No Content
    }
    [Authorize(Roles = "Admin")]

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteUser(int id)
    {
        var user = await _context.Users.FindAsync(id);

        if (user == null)
            return NotFound();

        _context.Users.Remove(user);
        await _context.SaveChangesAsync();

        return NoContent();
    }

}