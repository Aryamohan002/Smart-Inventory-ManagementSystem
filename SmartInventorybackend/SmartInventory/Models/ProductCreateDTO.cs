namespace SmartInventory.Models
{
    public class ProductCreateDTO
    {
        public string ProductName { get; set; }
        public int SupplierId { get; set; }   
        public int Quantity { get; set; }
        public decimal Price { get; set; }
    }
}