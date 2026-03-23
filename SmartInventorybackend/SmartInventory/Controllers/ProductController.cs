using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartInventory.Data;
using SmartInventory.Models;
using System.Collections.Generic;

namespace SmartInventory.Controllers
{
    

    
    [ApiController]
    [Route("api/[controller]")]
    public class ProductController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProductController(ApplicationDbContext context)
        {
            _context = context;
        }

        [Authorize(Roles ="Admin,Staff,User")]

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            try
            {
                var products = await _context.Products
                    .Include(p => p.Supplier)
                    .Select(p => new ProductReadDTO
                    {
                        ID = p.Id,
                        ProductName = p.ProductName,
                        SupplierId = p.SupplierId,
                        SupplierName = p.Supplier != null
                            ? p.Supplier.SupplierName
                            : null,
                        Quantity = p.Quantity,
                        Price = p.Price,
                    })
                    .ToListAsync();

                return Ok(products);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.ToString());
            }
        }
        [Authorize(Roles = "Admin,Staff,User")]

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetProduct(int id)
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null)
            {
                return NotFound();
            }
            return Ok(product);
        }
        [Authorize(Roles = "Admin,Staff")]
        [HttpPost]
        public async Task<IActionResult> AddProduct([FromBody] ProductCreateDTO dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var supplierExists = await _context.Suppliers
                .AnyAsync(s => s.SupplierId == dto.SupplierId);

            if (!supplierExists)
                return BadRequest(new { message = "Invalid Supplier ID" });

            var productExists = await _context.Products.AnyAsync(p =>
                p.SupplierId == dto.SupplierId &&
                p.ProductName.ToLower() == dto.ProductName.ToLower());

            if (productExists)
                return BadRequest(new { message = "This supplier already supplies this product." });

            var product = new Product
            {
                ProductName = dto.ProductName,
                SupplierId = dto.SupplierId,
                Price = dto.Price,
                Quantity = dto.Quantity
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return Ok(product);
        }
        [Authorize(Roles = "Admin,Staff")]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, ProductUpdateDto dto)
        {
            var product = await _context.Products.FindAsync(id);

            if (product == null)
                return NotFound();

            product.ProductName = dto.ProductName;
            product.SupplierId = dto.SupplierId;
            product.Price = dto.Price;          
            product.Quantity = dto.Quantity;
            await _context.SaveChangesAsync();

            return Ok(product);
        }


        [Authorize(Roles = "Admin")]

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            var product = await _context.Products.FindAsync(id);

            if (product == null)
                return NotFound();

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();

            return NoContent();
        }
        [Authorize(Roles = "Admin,Staff")]
        [HttpGet("lowstock")]
        public async Task<IActionResult> GetLowStock()
        {
            var lowStockProducts = await _context.Products
                .Include(p => p.Supplier)
                .Where(p => p.Quantity <= 5)
                .Select(p => new
                {
                    p.Id,
                    p.ProductName,
                    p.Quantity,
                    p.Price,
                    SupplierName = p.Supplier != null
                        ? p.Supplier.SupplierName
                        : "N/A"
                })
                .ToListAsync();

            return Ok(lowStockProducts);
        }
        [Authorize(Roles = "Admin,Staff")]
        [HttpGet("outofstock")]
        public async Task<IActionResult> GetOutofStock()
        {
            var outofStockProducts = await _context.Products
                .Include(p => p.Supplier)
                .Where(p => p.Quantity <= 0)
                .Select(p => new
                {
                    p.Id,
                    p.ProductName,
                    p.Quantity,
                    p.Price,
                    SupplierName = p.Supplier != null
                        ? p.Supplier.SupplierName
                        : "N/A"
                })
                .ToListAsync();

            return Ok(outofStockProducts);
        }
        [Authorize(Roles = "Admin,Staff,User")]
        [HttpGet("totalvalue")]
        public async Task<IActionResult> GetTotalInventoryValue()
        {
            var totalValue = await _context.Products
                .SumAsync(p => p.Quantity * p.Price);

            return Ok(new { TotalInventoryValue = totalValue });
        }
        [HttpGet("search")]
        public async Task<IActionResult> Search(string query)
        {
            if (string.IsNullOrWhiteSpace(query))
            {
                return Ok(await _context.Products.ToListAsync());
            }

            var products = await _context.Products
                .Where(p => p.ProductName.Contains(query))
                .ToListAsync();

            return Ok(products);
        }

    }
}

