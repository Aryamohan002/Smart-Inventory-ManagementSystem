namespace SmartInventory.Models
{
    public class ProductUpdateDto
    {
        public string ProductName { get; set; }
        public int SupplierId { get; set; }
        public decimal Price { get; set; }
        public int Quantity{get; set; }
    }
}
